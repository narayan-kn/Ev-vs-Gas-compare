# 🚗⚡ EV vs Gas Car Cost Calculator

A simple, interactive web calculator to compare the annual fuel costs between Electric Vehicles (EVs) and Gas-powered cars.

## Features

- **Real-time Calculations**: Automatically updates as you change input values
- **Comprehensive Comparison**: Shows annual costs, cost per mile, and 5-year projections
- **User-Friendly Interface**: Clean, modern design with intuitive inputs
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Visual Feedback**: Color-coded savings indicators and animated results

## Parameters

### Gas Car Inputs:
- **Gas Price ($/gallon)**: Current price per gallon of gasoline
- **Miles Per Gallon (MPG)**: Fuel efficiency of the gas vehicle
- **Miles Driven Per Year**: Annual mileage

### Electric Vehicle Inputs:
- **Electricity Rate ($/kWh)**: Cost per kilowatt-hour of electricity
- **Miles Per kWh (Efficiency)**: How many miles you can drive per kWh of energy
- **Miles Driven Per Year**: Annual mileage

## Calculations

### Gas Car Annual Cost:
```
Gallons Needed = Miles Per Year / MPG
Annual Cost = Gallons Needed × Gas Price
Cost Per Mile = Annual Cost / Miles Per Year
```

### EV Annual Cost:
```
kWh Needed = Miles Per Year / Miles Per kWh
Annual Cost = kWh Needed × Electricity Rate
Cost Per Mile = Annual Cost / Miles Per Year
```

### Savings:
```
Annual Savings = Gas Car Cost - EV Cost
5-Year Savings = Annual Savings × 5
```

## How to Use

1. Open `index.html` in any modern web browser
2. Enter your gas car parameters (gas price, MPG, annual miles)
3. Enter your EV parameters (electricity rate, miles per kWh, annual miles)
4. The calculator automatically updates with results showing:
   - Annual fuel/charging costs for each vehicle
   - Cost per mile comparison
   - Annual and 5-year savings
   - Which vehicle is more economical

## Example Scenarios

### Scenario 1: Typical Commuter
- Gas: $3.50/gallon, 30 MPG, 12,000 miles/year
- EV: $0.13/kWh, 3.5 miles/kWh, 12,000 miles/year
- **Result**: EV saves ~$952/year

### Scenario 2: High Mileage Driver
- Gas: $3.50/gallon, 25 MPG, 20,000 miles/year
- EV: $0.13/kWh, 3.5 miles/kWh, 20,000 miles/year
- **Result**: EV saves ~$2,057/year

## Files

- `index.html` - Main HTML structure
- `styles.css` - Styling and responsive design
- `calculator.js` - Calculation logic and interactivity
- `README.md` - This documentation file

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## Tips for Accurate Calculations

1. **Gas Price**: Use your local average gas price
2. **MPG**: Check your car's actual MPG (not just EPA estimates)
3. **Electricity Rate**: Check your utility bill for $/kWh (typically $0.10-$0.20/kWh)
4. **Miles Per kWh**: Check your EV's efficiency rating (typically 2.5-4.5 miles/kWh)
5. **Annual Miles**: Use your actual driving patterns

## Notes

- The calculator assumes consistent driving patterns throughout the year
- Does not include maintenance costs, insurance, or vehicle purchase price
- EV charging costs may vary based on time-of-use electricity rates
- Gas prices fluctuate; update regularly for accurate comparisons

## License

Free to use and modify for personal or commercial purposes.

---

Created with ❤️ for comparing EV and Gas vehicle costs