// Cities and filters for the CA firm directory. City pages are not published until genuine listings exist,
// so a city opens the directory filtered to it (a noindex view).
export const CITIES = [
  ['bengaluru', 'Bangalore', 'Karnataka'],
  ['mumbai', 'Mumbai', 'Maharashtra'],
  ['delhi', 'Delhi', 'Delhi NCR'],
  ['hyderabad', 'Hyderabad', 'Telangana'],
  ['chennai', 'Chennai', 'Tamil Nadu'],
  ['kolkata', 'Kolkata', 'West Bengal'],
]
export const MORE_CITIES = [['pune', 'Pune'], ['ahmedabad', 'Ahmedabad'], ['mysuru', 'Mysore'], ['kochi', 'Kochi'], ['jaipur', 'Jaipur'], ['indore', 'Indore'], ['surat', 'Surat'], ['chandigarh', 'Chandigarh'], ['lucknow', 'Lucknow'], ['coimbatore', 'Coimbatore'], ['mangaluru', 'Mangalore'], ['nagpur', 'Nagpur']]
export const ALL_CITIES = [...CITIES.map(([s, n]) => [s, n]), ...MORE_CITIES]
export const STRUCTURES = ['Individual practice', 'Partnership', 'LLP']
export const LANGUAGES = ['English', 'Hindi', 'Kannada', 'Tamil', 'Telugu', 'Malayalam', 'Marathi', 'Bengali', 'Gujarati']
