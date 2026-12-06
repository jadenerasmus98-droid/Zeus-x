//+------------------------------------------------------------------+
//| ZEUS X ICT Gold Chart Indicator                                  |
//| Chart analysis only. No orders are placed.                      |
//+------------------------------------------------------------------+
#property copyright "ZEUS X"
#property version   "1.00"
#property strict
#property indicator_chart_window
#property indicator_buffers 3
#property indicator_plots   3

#property indicator_label1  "ZEUS X BUY"
#property indicator_type1   DRAW_ARROW
#property indicator_color1  clrLimeGreen
#property indicator_width1  2
#property indicator_label2  "ZEUS X SELL"
#property indicator_type2   DRAW_ARROW
#property indicator_color2  clrTomato
#property indicator_width2  2
#property indicator_label3  "Daily VWAP"
#property indicator_type3   DRAW_LINE
#property indicator_color3  clrGold
#property indicator_width3  1

input int    SwingLookback       = 20;    // Bars used to find prior liquidity
input int    MinimumFVGPoints    = 30;    // Minimum FVG size in broker points
input bool   RequireFVG          = true;  // Require a 3-candle fair value gap
input bool   RequireVWAP         = true;  // Require close on correct VWAP side
input bool   EnablePopupAlerts   = true;  // Alert once when a new bar confirms
input bool   EnablePushAlerts    = false; // Requires MT5 push notifications setup
input int    ArrowOffsetPoints   = 80;    // Arrow distance from candle

double BuyBuffer[];
double SellBuffer[];
double VWAPBuffer[];
datetime lastAlertBar = 0;

int OnInit()
{
   SetIndexBuffer(0, BuyBuffer, INDICATOR_DATA);
   SetIndexBuffer(1, SellBuffer, INDICATOR_DATA);
   SetIndexBuffer(2, VWAPBuffer, INDICATOR_DATA);
   ArraySetAsSeries(BuyBuffer, true);
   ArraySetAsSeries(SellBuffer, true);
   ArraySetAsSeries(VWAPBuffer, true);
   PlotIndexSetInteger(0, PLOT_ARROW, 233);
   PlotIndexSetInteger(1, PLOT_ARROW, 234);
   PlotIndexSetDouble(0, PLOT_EMPTY_VALUE, EMPTY_VALUE);
   PlotIndexSetDouble(1, PLOT_EMPTY_VALUE, EMPTY_VALUE);
   IndicatorSetString(INDICATOR_SHORTNAME, "ZEUS X ICT Gold + VWAP");
   return(INIT_SUCCEEDED);
}

int OnCalculate(const int rates_total,
                const int prev_calculated,
                const datetime &time[],
                const double &open[],
                const double &high[],
                const double &low[],
                const double &close[],
                const long &tick_volume[],
                const long &volume[],
                const int &spread[])
{
   if(rates_total < SwingLookback + 5)
      return(0);

   ArraySetAsSeries(time, true);
   ArraySetAsSeries(high, true);
   ArraySetAsSeries(low, true);
   ArraySetAsSeries(close, true);
   ArraySetAsSeries(tick_volume, true);
   ArraySetAsSeries(volume, true);

   double cumulativePV = 0.0;
   double cumulativeVolume = 0.0;
   int currentDay = -1;

   // Walk oldest to newest so the daily VWAP accumulates chronologically.
   for(int i = rates_total - 1; i >= 0; i--)
   {
      BuyBuffer[i] = EMPTY_VALUE;
      SellBuffer[i] = EMPTY_VALUE;

      MqlDateTime parts;
      TimeToStruct(time[i], parts);
      int dayKey = parts.year * 10000 + parts.mon * 100 + parts.day;
      if(dayKey != currentDay)
      {
         currentDay = dayKey;
         cumulativePV = 0.0;
         cumulativeVolume = 0.0;
      }

      double barVolume = (double)tick_volume[i];
      if(volume[i] > 0)
         barVolume = (double)volume[i];
      if(barVolume <= 0.0)
         barVolume = 1.0;

      double typical = (high[i] + low[i] + close[i]) / 3.0;
      cumulativePV += typical * barVolume;
      cumulativeVolume += barVolume;
      VWAPBuffer[i] = (cumulativeVolume > 0.0 ? cumulativePV / cumulativeVolume : typical);

      // Ignore the forming candle and bars without enough older history.
      if(i == 0 || i + SwingLookback + 1 >= rates_total)
         continue;

      double priorHigh = high[i + 2];
      double priorLow  = low[i + 2];
      for(int j = i + 2; j <= i + SwingLookback + 1; j++)
      {
         if(high[j] > priorHigh) priorHigh = high[j];
         if(low[j] < priorLow)   priorLow = low[j];
      }

      bool sweptLow  = (low[i] < priorLow && close[i] > priorLow);
      bool sweptHigh = (high[i] > priorHigh && close[i] < priorHigh);

      double bullGap = low[i] - high[i + 2];
      double bearGap = low[i + 2] - high[i];
      bool bullishFVG = (bullGap >= MinimumFVGPoints * _Point);
      bool bearishFVG = (bearGap >= MinimumFVGPoints * _Point);

      bool aboveVWAP = (!RequireVWAP || close[i] > VWAPBuffer[i]);
      bool belowVWAP = (!RequireVWAP || close[i] < VWAPBuffer[i]);
      bool fvgBuyOK  = (!RequireFVG || bullishFVG);
      bool fvgSellOK = (!RequireFVG || bearishFVG);

      if(sweptLow && fvgBuyOK && aboveVWAP)
         BuyBuffer[i] = low[i] - ArrowOffsetPoints * _Point;

      if(sweptHigh && fvgSellOK && belowVWAP)
         SellBuffer[i] = high[i] + ArrowOffsetPoints * _Point;

      if(i == 1 && time[i] != lastAlertBar)
      {
         if(BuyBuffer[i] != EMPTY_VALUE)
         {
            string msg = "ZEUS X BUY setup on " + _Symbol + " " + EnumToString(_Period) +
                         " | liquidity sweep + FVG/VWAP rules";
            if(EnablePopupAlerts) Alert(msg);
            if(EnablePushAlerts) SendNotification(msg);
            lastAlertBar = time[i];
         }
         else if(SellBuffer[i] != EMPTY_VALUE)
         {
            string msg = "ZEUS X SELL setup on " + _Symbol + " " + EnumToString(_Period) +
                         " | liquidity sweep + FVG/VWAP rules";
            if(EnablePopupAlerts) Alert(msg);
            if(EnablePushAlerts) SendNotification(msg);
            lastAlertBar = time[i];
         }
      }
   }
   return(rates_total);
}
//+------------------------------------------------------------------+
