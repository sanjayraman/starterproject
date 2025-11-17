// Storage keys
const STORAGE_KEY = 'calls_data';
const THEME_KEY = 'theme_preference';

// S&P 500 Companies List (alphabetically sorted)
const SP500_COMPANIES = [
    { name: '3M Company', ticker: 'MMM' },
    { name: 'Abbott Laboratories', ticker: 'ABT' },
    { name: 'AbbVie Inc.', ticker: 'ABBV' },
    { name: 'Accenture plc', ticker: 'ACN' },
    { name: 'Adobe Inc.', ticker: 'ADBE' },
    { name: 'Advanced Micro Devices', ticker: 'AMD' },
    { name: 'AES Corporation', ticker: 'AES' },
    { name: 'AFLAC Incorporated', ticker: 'AFL' },
    { name: 'Agilent Technologies', ticker: 'A' },
    { name: 'Air Products and Chemicals', ticker: 'APD' },
    { name: 'Akamai Technologies', ticker: 'AKAM' },
    { name: 'Albemarle Corporation', ticker: 'ALB' },
    { name: 'Alexandria Real Estate Equities', ticker: 'ARE' },
    { name: 'Align Technology', ticker: 'ALGN' },
    { name: 'Allegion plc', ticker: 'ALLE' },
    { name: 'Allstate Corporation', ticker: 'ALL' },
    { name: 'Alphabet Inc. Class A', ticker: 'GOOGL' },
    { name: 'Alphabet Inc. Class C', ticker: 'GOOG' },
    { name: 'Amazon.com Inc.', ticker: 'AMZN' },
    { name: 'Ameren Corporation', ticker: 'AEE' },
    { name: 'American Electric Power', ticker: 'AEP' },
    { name: 'American Express Company', ticker: 'AXP' },
    { name: 'American International Group', ticker: 'AIG' },
    { name: 'American Tower Corporation', ticker: 'AMT' },
    { name: 'American Water Works', ticker: 'AWK' },
    { name: 'Ameriprise Financial', ticker: 'AMP' },
    { name: 'Amphenol Corporation', ticker: 'APH' },
    { name: 'Analog Devices', ticker: 'ADI' },
    { name: 'Ansys Inc.', ticker: 'ANSS' },
    { name: 'Apple Inc.', ticker: 'AAPL' },
    { name: 'Applied Materials', ticker: 'AMAT' },
    { name: 'Aptiv PLC', ticker: 'APTV' },
    { name: 'Arista Networks', ticker: 'ANET' },
    { name: 'Arthur J. Gallagher & Co.', ticker: 'AJG' },
    { name: 'Assurant Inc.', ticker: 'AIZ' },
    { name: 'Atmos Energy Corporation', ticker: 'ATO' },
    { name: 'Autodesk Inc.', ticker: 'ADSK' },
    { name: 'Automatic Data Processing', ticker: 'ADP' },
    { name: 'AutoZone Inc.', ticker: 'AZO' },
    { name: 'AvalonBay Communities', ticker: 'AVB' },
    { name: 'Avery Dennison Corporation', ticker: 'AVY' },
    { name: 'Baker Hughes Company', ticker: 'BKR' },
    { name: 'Ball Corporation', ticker: 'BALL' },
    { name: 'Bank of America Corp', ticker: 'BAC' },
    { name: 'Bath & Body Works Inc.', ticker: 'BBWI' },
    { name: 'Baxter International Inc.', ticker: 'BAX' },
    { name: 'Becton Dickinson', ticker: 'BDX' },
    { name: 'Berkshire Hathaway Class B', ticker: 'BRK.B' },
    { name: 'Best Buy Co. Inc.', ticker: 'BBY' },
    { name: 'Bio-Rad Laboratories', ticker: 'BIO' },
    { name: 'Bio-Techne Corp', ticker: 'TECH' },
    { name: 'BlackRock Inc.', ticker: 'BLK' },
    { name: 'Boeing Company', ticker: 'BA' },
    { name: 'Booking Holdings Inc.', ticker: 'BKNG' },
    { name: 'BorgWarner Inc.', ticker: 'BWA' },
    { name: 'Boston Properties', ticker: 'BXP' },
    { name: 'Boston Scientific', ticker: 'BSX' },
    { name: 'Broadcom Inc.', ticker: 'AVGO' },
    { name: 'Broadridge Financial Solutions', ticker: 'BR' },
    { name: 'Brown & Brown Inc.', ticker: 'BRO' },
    { name: 'Brown-Forman Corporation', ticker: 'BF.B' },
    { name: 'Builders FirstSource', ticker: 'BLDR' },
    { name: 'Cadence Design Systems', ticker: 'CDNS' },
    { name: 'Caesars Entertainment', ticker: 'CZR' },
    { name: 'Camden Property Trust', ticker: 'CPT' },
    { name: 'Campbell Soup Company', ticker: 'CPB' },
    { name: 'Capital One Financial', ticker: 'COF' },
    { name: 'Cardinal Health Inc.', ticker: 'CAH' },
    { name: 'CarMax Inc.', ticker: 'KMX' },
    { name: 'Carnival Corporation', ticker: 'CCL' },
    { name: 'Carrier Global', ticker: 'CARR' },
    { name: 'Catalent Inc.', ticker: 'CTLT' },
    { name: 'Caterpillar Inc.', ticker: 'CAT' },
    { name: 'CBRE Group', ticker: 'CBRE' },
    { name: 'CDW Corporation', ticker: 'CDW' },
    { name: 'Celanese Corporation', ticker: 'CE' },
    { name: 'Centene Corporation', ticker: 'CNC' },
    { name: 'CenterPoint Energy', ticker: 'CNP' },
    { name: 'Ceridian HCM Holding', ticker: 'CDAY' },
    { name: 'CF Industries Holdings', ticker: 'CF' },
    { name: 'Charles River Laboratories', ticker: 'CRL' },
    { name: 'Charles Schwab Corporation', ticker: 'SCHW' },
    { name: 'Charter Communications', ticker: 'CHTR' },
    { name: 'Chevron Corporation', ticker: 'CVX' },
    { name: 'Chipotle Mexican Grill', ticker: 'CMG' },
    { name: 'Chubb Limited', ticker: 'CB' },
    { name: 'Church & Dwight', ticker: 'CHD' },
    { name: 'Cigna Corporation', ticker: 'CI' },
    { name: 'Cincinnati Financial', ticker: 'CINF' },
    { name: 'Cintas Corporation', ticker: 'CTAS' },
    { name: 'Cisco Systems', ticker: 'CSCO' },
    { name: 'Citigroup Inc.', ticker: 'C' },
    { name: 'Citizens Financial Group', ticker: 'CFG' },
    { name: 'Citrix Systems', ticker: 'CTXS' },
    { name: 'Clorox Company', ticker: 'CLX' },
    { name: 'CME Group Inc.', ticker: 'CME' },
    { name: 'CMS Energy Corporation', ticker: 'CMS' },
    { name: 'Coca-Cola Company', ticker: 'KO' },
    { name: 'Cognizant Technology Solutions', ticker: 'CTSH' },
    { name: 'Colgate-Palmolive Company', ticker: 'CL' },
    { name: 'Comcast Corporation', ticker: 'CMCSA' },
    { name: 'Comerica Inc.', ticker: 'CMA' },
    { name: 'Conagra Brands', ticker: 'CAG' },
    { name: 'ConocoPhillips', ticker: 'COP' },
    { name: 'Consolidated Edison', ticker: 'ED' },
    { name: 'Constellation Energy', ticker: 'CEG' },
    { name: 'Cooper Companies', ticker: 'COO' },
    { name: 'Copart Inc.', ticker: 'CPRT' },
    { name: 'Corning Inc.', ticker: 'GLW' },
    { name: 'Corteva Inc.', ticker: 'CTVA' },
    { name: 'Costco Wholesale Corp', ticker: 'COST' },
    { name: 'Crown Castle Inc.', ticker: 'CCI' },
    { name: 'CSX Corporation', ticker: 'CSX' },
    { name: 'Cummins Inc.', ticker: 'CMI' },
    { name: 'CVS Health Corporation', ticker: 'CVS' },
    { name: 'D.R. Horton', ticker: 'DHI' },
    { name: 'Danaher Corporation', ticker: 'DHR' },
    { name: 'Darden Restaurants', ticker: 'DRI' },
    { name: 'DaVita Inc.', ticker: 'DVA' },
    { name: 'Deere & Company', ticker: 'DE' },
    { name: 'Delta Air Lines', ticker: 'DAL' },
    { name: 'Dentsply Sirona', ticker: 'XRAY' },
    { name: 'Devon Energy Corporation', ticker: 'DVN' },
    { name: 'Dexcom Inc.', ticker: 'DXCM' },
    { name: 'Diamondback Energy', ticker: 'FANG' },
    { name: 'Digital Realty Trust', ticker: 'DLR' },
    { name: 'Discover Financial Services', ticker: 'DFS' },
    { name: 'Dish Network Corporation', ticker: 'DISH' },
    { name: 'Dollar General', ticker: 'DG' },
    { name: 'Dollar Tree Inc.', ticker: 'DLTR' },
    { name: 'Dominion Energy', ticker: 'D' },
    { name: 'Dover Corporation', ticker: 'DOV' },
    { name: 'Dow Inc.', ticker: 'DOW' },
    { name: 'DTE Energy Company', ticker: 'DTE' },
    { name: 'Duke Energy Corporation', ticker: 'DUK' },
    { name: 'Duke Realty Corporation', ticker: 'DRE' },
    { name: 'DXC Technology Company', ticker: 'DXC' },
    { name: 'Eastman Chemical Company', ticker: 'EMN' },
    { name: 'Eaton Corporation plc', ticker: 'ETN' },
    { name: 'eBay Inc.', ticker: 'EBAY' },
    { name: 'Ecolab Inc.', ticker: 'ECL' },
    { name: 'Edwards Lifesciences', ticker: 'EW' },
    { name: 'Electronic Arts', ticker: 'EA' },
    { name: 'Elevance Health', ticker: 'ELV' },
    { name: 'Elanco Animal Health', ticker: 'ELAN' },
    { name: 'Emerson Electric Co.', ticker: 'EMR' },
    { name: 'Enphase Energy', ticker: 'ENPH' },
    { name: 'Entergy Corporation', ticker: 'ETR' },
    { name: 'EOG Resources', ticker: 'EOG' },
    { name: 'EPAM Systems', ticker: 'EPAM' },
    { name: 'Equifax Inc.', ticker: 'EFX' },
    { name: 'Equinix Inc.', ticker: 'EQIX' },
    { name: 'Equity Residential', ticker: 'EQR' },
    { name: 'Essex Property Trust', ticker: 'ESS' },
    { name: 'Estée Lauder Companies', ticker: 'EL' },
    { name: 'Etsy Inc.', ticker: 'ETSY' },
    { name: 'Everest Re Group', ticker: 'RE' },
    { name: 'Eversource Energy', ticker: 'ES' },
    { name: 'Exelon Corporation', ticker: 'EXC' },
    { name: 'Expedia Group', ticker: 'EXPE' },
    { name: 'Expeditors International', ticker: 'EXPD' },
    { name: 'Extra Space Storage', ticker: 'EXR' },
    { name: 'Exxon Mobil Corporation', ticker: 'XOM' },
    { name: 'F5 Inc.', ticker: 'FFIV' },
    { name: 'FactSet Research Systems', ticker: 'FDS' },
    { name: 'Fastenal Company', ticker: 'FAST' },
    { name: 'Federal Realty Investment Trust', ticker: 'FRT' },
    { name: 'FedEx Corporation', ticker: 'FDX' },
    { name: 'Fidelity National Information Services', ticker: 'FIS' },
    { name: 'Fifth Third Bancorp', ticker: 'FITB' },
    { name: 'FirstEnergy Corp.', ticker: 'FE' },
    { name: 'Fiserv Inc.', ticker: 'FI' },
    { name: 'FleetCor Technologies', ticker: 'FLT' },
    { name: 'FMC Corporation', ticker: 'FMC' },
    { name: 'Ford Motor Company', ticker: 'F' },
    { name: 'Fortinet Inc.', ticker: 'FTNT' },
    { name: 'Fortive Corporation', ticker: 'FTV' },
    { name: 'Fox Corporation Class A', ticker: 'FOXA' },
    { name: 'Fox Corporation Class B', ticker: 'FOX' },
    { name: 'Franklin Resources', ticker: 'BEN' },
    { name: 'Freeport-McMoRan Inc.', ticker: 'FCX' },
    { name: 'Gap Inc.', ticker: 'GPS' },
    { name: 'Garmin Ltd.', ticker: 'GRMN' },
    { name: 'GE HealthCare Technologies', ticker: 'GEHC' },
    { name: 'General Dynamics', ticker: 'GD' },
    { name: 'General Electric', ticker: 'GE' },
    { name: 'General Mills', ticker: 'GIS' },
    { name: 'General Motors', ticker: 'GM' },
    { name: 'Genuine Parts Company', ticker: 'GPC' },
    { name: 'Gilead Sciences', ticker: 'GILD' },
    { name: 'Global Payments Inc.', ticker: 'GPN' },
    { name: 'Goldman Sachs Group', ticker: 'GS' },
    { name: 'Halliburton Company', ticker: 'HAL' },
    { name: 'Harley-Davidson', ticker: 'HOG' },
    { name: 'Hartford Financial Services', ticker: 'HIG' },
    { name: 'Hasbro Inc.', ticker: 'HAS' },
    { name: 'HCA Healthcare', ticker: 'HCA' },
    { name: 'Healthpeak Properties', ticker: 'PEAK' },
    { name: 'Henry Schein Inc.', ticker: 'HSIC' },
    { name: 'Hershey Company', ticker: 'HSY' },
    { name: 'Hess Corporation', ticker: 'HES' },
    { name: 'Hewlett Packard Enterprise', ticker: 'HPE' },
    { name: 'Hilton Worldwide Holdings', ticker: 'HLT' },
    { name: 'Hologic Inc.', ticker: 'HOLX' },
    { name: 'Home Depot', ticker: 'HD' },
    { name: 'Honeywell International', ticker: 'HON' },
    { name: 'Hormel Foods Corporation', ticker: 'HRL' },
    { name: 'Host Hotels & Resorts', ticker: 'HST' },
    { name: 'Howmet Aerospace', ticker: 'HWM' },
    { name: 'HP Inc.', ticker: 'HPQ' },
    { name: 'Humana Inc.', ticker: 'HUM' },
    { name: 'Huntington Bancshares', ticker: 'HBAN' },
    { name: 'Huntington Ingalls Industries', ticker: 'HII' },
    { name: 'IDEXX Laboratories', ticker: 'IDXX' },
    { name: 'IDEX Corporation', ticker: 'IEX' },
    { name: 'Illinois Tool Works', ticker: 'ITW' },
    { name: 'Illumina Inc.', ticker: 'ILMN' },
    { name: 'Incyte Corporation', ticker: 'INCY' },
    { name: 'Ingersoll Rand', ticker: 'IR' },
    { name: 'Intel Corporation', ticker: 'INTC' },
    { name: 'Intercontinental Exchange', ticker: 'ICE' },
    { name: 'International Business Machines', ticker: 'IBM' },
    { name: 'International Flavors & Fragrances', ticker: 'IFF' },
    { name: 'Interpublic Group', ticker: 'IPG' },
    { name: 'Intuit Inc.', ticker: 'INTU' },
    { name: 'Intuitive Surgical', ticker: 'ISRG' },
    { name: 'Invesco Ltd.', ticker: 'IVZ' },
    { name: 'Iron Mountain Incorporated', ticker: 'IRM' },
    { name: 'J.B. Hunt Transport Services', ticker: 'JBHT' },
    { name: 'Jacobs Solutions', ticker: 'J' },
    { name: 'JPMorgan Chase & Co.', ticker: 'JPM' },
    { name: 'Juniper Networks', ticker: 'JNPR' },
    { name: 'Kellogg Company', ticker: 'K' },
    { name: 'KeyCorp', ticker: 'KEY' },
    { name: 'Keysight Technologies', ticker: 'KEYS' },
    { name: 'Kimberly-Clark Corporation', ticker: 'KMB' },
    { name: 'Kinder Morgan Inc.', ticker: 'KMI' },
    { name: 'KLA Corporation', ticker: 'KLAC' },
    { name: 'Kraft Heinz Company', ticker: 'KHC' },
    { name: 'Kroger Company', ticker: 'KR' },
    { name: 'L3Harris Technologies', ticker: 'LHX' },
    { name: 'Lam Research Corporation', ticker: 'LRCX' },
    { name: 'Lamb Weston Holdings', ticker: 'LW' },
    { name: 'Las Vegas Sands', ticker: 'LVS' },
    { name: 'Leidos Holdings', ticker: 'LDOS' },
    { name: 'Lennar Corporation', ticker: 'LEN' },
    { name: 'Lilly (Eli) & Company', ticker: 'LLY' },
    { name: 'Lincoln National', ticker: 'LNC' },
    { name: 'Live Nation Entertainment', ticker: 'LYV' },
    { name: 'LKQ Corporation', ticker: 'LKQ' },
    { name: 'Lockheed Martin Corporation', ticker: 'LMT' },
    { name: 'Loews Corporation', ticker: 'L' },
    { name: 'Lowe\'s Companies', ticker: 'LOW' },
    { name: 'Lumen Technologies', ticker: 'LUMN' },
    { name: 'LyondellBasell Industries', ticker: 'LYB' },
    { name: 'M&T Bank Corporation', ticker: 'MTB' },
    { name: 'Marathon Oil Corporation', ticker: 'MRO' },
    { name: 'Marathon Petroleum', ticker: 'MPC' },
    { name: 'MarketAxess Holdings', ticker: 'MKTX' },
    { name: 'Marriott International', ticker: 'MAR' },
    { name: 'Marsh & McLennan', ticker: 'MMC' },
    { name: 'Martin Marietta Materials', ticker: 'MLM' },
    { name: 'Masco Corporation', ticker: 'MAS' },
    { name: 'Mastercard Incorporated', ticker: 'MA' },
    { name: 'Match Group Inc.', ticker: 'MTCH' },
    { name: 'McCormick & Company', ticker: 'MKC' },
    { name: 'McDonald\'s Corporation', ticker: 'MCD' },
    { name: 'McKesson Corporation', ticker: 'MCK' },
    { name: 'Medtronic plc', ticker: 'MDT' },
    { name: 'Merck & Co.', ticker: 'MRK' },
    { name: 'Meta Platforms Inc.', ticker: 'META' },
    { name: 'MetLife Inc.', ticker: 'MET' },
    { name: 'Mettler-Toledo International', ticker: 'MTD' },
    { name: 'MGM Resorts International', ticker: 'MGM' },
    { name: 'Microchip Technology', ticker: 'MCHP' },
    { name: 'Micron Technology', ticker: 'MU' },
    { name: 'Microsoft Corporation', ticker: 'MSFT' },
    { name: 'Mid-America Apartment Communities', ticker: 'MAA' },
    { name: 'Moderna Inc.', ticker: 'MRNA' },
    { name: 'Mohawk Industries', ticker: 'MHK' },
    { name: 'Molina Healthcare', ticker: 'MOH' },
    { name: 'Molson Coors Beverage Company', ticker: 'TAP' },
    { name: 'Mondelez International', ticker: 'MDLZ' },
    { name: 'Monolithic Power Systems', ticker: 'MPWR' },
    { name: 'Monster Beverage', ticker: 'MNST' },
    { name: 'Moody\'s Corporation', ticker: 'MCO' },
    { name: 'Morgan Stanley', ticker: 'MS' },
    { name: 'Mosaic Company', ticker: 'MOS' },
    { name: 'Motorola Solutions', ticker: 'MSI' },
    { name: 'MPLX LP', ticker: 'MPLX' },
    { name: 'Nasdaq Inc.', ticker: 'NDAQ' },
    { name: 'NetApp Inc.', ticker: 'NTAP' },
    { name: 'Netflix Inc.', ticker: 'NFLX' },
    { name: 'Newmont Corporation', ticker: 'NEM' },
    { name: 'News Corporation Class A', ticker: 'NWSA' },
    { name: 'News Corporation Class B', ticker: 'NWS' },
    { name: 'NextEra Energy', ticker: 'NEE' },
    { name: 'Nike Inc.', ticker: 'NKE' },
    { name: 'NiSource Inc.', ticker: 'NI' },
    { name: 'Nordstrom Inc.', ticker: 'JWN' },
    { name: 'Norfolk Southern Corporation', ticker: 'NSC' },
    { name: 'Northern Trust Corporation', ticker: 'NTRS' },
    { name: 'Northrop Grumman Corporation', ticker: 'NOC' },
    { name: 'NortonLifeLock Inc.', ticker: 'NLOK' },
    { name: 'Norwegian Cruise Line Holdings', ticker: 'NCLH' },
    { name: 'NRG Energy Inc.', ticker: 'NRG' },
    { name: 'Nucor Corporation', ticker: 'NUE' },
    { name: 'Nvidia Corporation', ticker: 'NVDA' },
    { name: 'NVR Inc.', ticker: 'NVR' },
    { name: 'O\'Reilly Automotive', ticker: 'ORLY' },
    { name: 'Occidental Petroleum', ticker: 'OXY' },
    { name: 'Old Dominion Freight Line', ticker: 'ODFL' },
    { name: 'Omnicom Group', ticker: 'OMC' },
    { name: 'ON Semiconductor', ticker: 'ON' },
    { name: 'Oneok Inc.', ticker: 'OKE' },
    { name: 'Oracle Corporation', ticker: 'ORCL' },
    { name: 'Organon & Co.', ticker: 'OGN' },
    { name: 'Otis Worldwide Corporation', ticker: 'OTIS' },
    { name: 'PACCAR Inc.', ticker: 'PCAR' },
    { name: 'Packaging Corporation of America', ticker: 'PKG' },
    { name: 'Paramount Global', ticker: 'PARA' },
    { name: 'Parker-Hannifin Corporation', ticker: 'PH' },
    { name: 'Paychex Inc.', ticker: 'PAYX' },
    { name: 'Paycom Software', ticker: 'PAYC' },
    { name: 'PayPal Holdings', ticker: 'PYPL' },
    { name: 'Penn National Gaming', ticker: 'PENN' },
    { name: 'Pentair plc', ticker: 'PNR' },
    { name: 'PepsiCo Inc.', ticker: 'PEP' },
    { name: 'Pfizer Inc.', ticker: 'PFE' },
    { name: 'PG&E Corporation', ticker: 'PCG' },
    { name: 'Philip Morris International', ticker: 'PM' },
    { name: 'Phillips 66', ticker: 'PSX' },
    { name: 'Pinnacle West Capital', ticker: 'PNW' },
    { name: 'Pioneer Natural Resources', ticker: 'PXD' },
    { name: 'PNC Financial Services', ticker: 'PNC' },
    { name: 'Pool Corporation', ticker: 'POOL' },
    { name: 'PPG Industries', ticker: 'PPG' },
    { name: 'PPL Corporation', ticker: 'PPL' },
    { name: 'Principal Financial Group', ticker: 'PFG' },
    { name: 'Procter & Gamble', ticker: 'PG' },
    { name: 'Progressive Corporation', ticker: 'PGR' },
    { name: 'Prologis Inc.', ticker: 'PLD' },
    { name: 'Prudential Financial', ticker: 'PRU' },
    { name: 'PTC Inc.', ticker: 'PTC' },
    { name: 'Public Service Enterprise Group', ticker: 'PEG' },
    { name: 'Public Storage', ticker: 'PSA' },
    { name: 'PulteGroup Inc.', ticker: 'PHM' },
    { name: 'Qorvo Inc.', ticker: 'QRVO' },
    { name: 'Quanta Services', ticker: 'PWR' },
    { name: 'Qualcomm Incorporated', ticker: 'QCOM' },
    { name: 'Quest Diagnostics', ticker: 'DGX' },
    { name: 'Ralph Lauren Corporation', ticker: 'RL' },
    { name: 'Raymond James Financial', ticker: 'RJF' },
    { name: 'Realty Income Corporation', ticker: 'O' },
    { name: 'Regency Centers Corporation', ticker: 'REG' },
    { name: 'Regeneron Pharmaceuticals', ticker: 'REGN' },
    { name: 'Regions Financial Corporation', ticker: 'RF' },
    { name: 'Republic Services', ticker: 'RSG' },
    { name: 'ResMed Inc.', ticker: 'RMD' },
    { name: 'Robert Half International', ticker: 'RHI' },
    { name: 'Rockwell Automation', ticker: 'ROK' },
    { name: 'Rollins Inc.', ticker: 'ROL' },
    { name: 'Roper Technologies', ticker: 'ROP' },
    { name: 'Ross Stores Inc.', ticker: 'ROST' },
    { name: 'Royal Caribbean Group', ticker: 'RCL' },
    { name: 'S&P Global Inc.', ticker: 'SPGI' },
    { name: 'Salesforce Inc.', ticker: 'CRM' },
    { name: 'SBA Communications', ticker: 'SBAC' },
    { name: 'Schlumberger Limited', ticker: 'SLB' },
    { name: 'Seagate Technology Holdings', ticker: 'STX' },
    { name: 'Sealed Air Corporation', ticker: 'SEE' },
    { name: 'Sempra Energy', ticker: 'SRE' },
    { name: 'Sherwin-Williams Company', ticker: 'SHW' },
    { name: 'Signature Bank', ticker: 'SBNY' },
    { name: 'Simon Property Group', ticker: 'SPG' },
    { name: 'Skyworks Solutions', ticker: 'SWKS' },
    { name: 'Snap-on Incorporated', ticker: 'SNA' },
    { name: 'SolarEdge Technologies', ticker: 'SEDG' },
    { name: 'Southern Company', ticker: 'SO' },
    { name: 'Southwest Airlines', ticker: 'LUV' },
    { name: 'Stanley Black & Decker', ticker: 'SWK' },
    { name: 'Starbucks Corporation', ticker: 'SBUX' },
    { name: 'State Street Corporation', ticker: 'STT' },
    { name: 'Steel Dynamics', ticker: 'STLD' },
    { name: 'Steris plc', ticker: 'STE' },
    { name: 'Stryker Corporation', ticker: 'SYK' },
    { name: 'SVB Financial Group', ticker: 'SIVB' },
    { name: 'Synopsys Inc.', ticker: 'SNPS' },
    { name: 'Sysco Corporation', ticker: 'SYY' },
    { name: 'T-Mobile US', ticker: 'TMUS' },
    { name: 'T. Rowe Price Group', ticker: 'TROW' },
    { name: 'Take-Two Interactive', ticker: 'TTWO' },
    { name: 'Tapestry Inc.', ticker: 'TPR' },
    { name: 'Target Corporation', ticker: 'TGT' },
    { name: 'TE Connectivity Ltd.', ticker: 'TEL' },
    { name: 'Teledyne Technologies', ticker: 'TDY' },
    { name: 'Teleflex Incorporated', ticker: 'TFX' },
    { name: 'Teradyne Inc.', ticker: 'TER' },
    { name: 'Tesla Inc.', ticker: 'TSLA' },
    { name: 'Texas Instruments', ticker: 'TXN' },
    { name: 'Textron Inc.', ticker: 'TXT' },
    { name: 'The Trade Desk', ticker: 'TTD' },
    { name: 'Thermo Fisher Scientific', ticker: 'TMO' },
    { name: 'TJX Companies Inc.', ticker: 'TJX' },
    { name: 'Tractor Supply Company', ticker: 'TSCO' },
    { name: 'Trane Technologies', ticker: 'TT' },
    { name: 'TransDigm Group', ticker: 'TDG' },
    { name: 'Travelers Companies Inc.', ticker: 'TRV' },
    { name: 'Trimble Inc.', ticker: 'TRMB' },
    { name: 'Truist Financial', ticker: 'TFC' },
    { name: 'Tyler Technologies', ticker: 'TYL' },
    { name: 'Tyson Foods Inc.', ticker: 'TSN' },
    { name: 'U.S. Bancorp', ticker: 'USB' },
    { name: 'UDR Inc.', ticker: 'UDR' },
    { name: 'Ulta Beauty Inc.', ticker: 'ULTA' },
    { name: 'Under Armour Class A', ticker: 'UAA' },
    { name: 'Under Armour Class C', ticker: 'UA' },
    { name: 'Union Pacific Corporation', ticker: 'UNP' },
    { name: 'United Airlines Holdings', ticker: 'UAL' },
    { name: 'United Parcel Service', ticker: 'UPS' },
    { name: 'United Rentals Inc.', ticker: 'URI' },
    { name: 'UnitedHealth Group Inc.', ticker: 'UNH' },
    { name: 'Universal Health Services', ticker: 'UHS' },
    { name: 'Valero Energy Corporation', ticker: 'VLO' },
    { name: 'Ventas Inc.', ticker: 'VTR' },
    { name: 'Verisign Inc.', ticker: 'VRSN' },
    { name: 'Verisk Analytics', ticker: 'VRSK' },
    { name: 'Vertex Pharmaceuticals', ticker: 'VRTX' },
    { name: 'VF Corporation', ticker: 'VFC' },
    { name: 'Vici Properties Inc.', ticker: 'VICI' },
    { name: 'Visa Inc.', ticker: 'V' },
    { name: 'Vistra Corp.', ticker: 'VST' },
    { name: 'VMware Inc.', ticker: 'VMW' },
    { name: 'Vulcan Materials Company', ticker: 'VMC' },
    { name: 'W.W. Grainger', ticker: 'GWW' },
    { name: 'Walgreens Boots Alliance', ticker: 'WBA' },
    { name: 'Walmart Inc.', ticker: 'WMT' },
    { name: 'Warner Bros. Discovery', ticker: 'WBD' },
    { name: 'Waste Management Inc.', ticker: 'WM' },
    { name: 'Waters Corporation', ticker: 'WAT' },
    { name: 'WEC Energy Group', ticker: 'WEC' },
    { name: 'Wells Fargo & Company', ticker: 'WFC' },
    { name: 'West Pharmaceutical Services', ticker: 'WST' },
    { name: 'Western Digital', ticker: 'WDC' },
    { name: 'Westinghouse Air Brake Technologies', ticker: 'WAB' },
    { name: 'Weyerhaeuser Company', ticker: 'WY' },
    { name: 'Whirlpool Corporation', ticker: 'WHR' },
    { name: 'Williams Companies', ticker: 'WMB' },
    { name: 'Willis Towers Watson', ticker: 'WTW' },
    { name: 'Xcel Energy Inc.', ticker: 'XEL' },
    { name: 'Xylem Inc.', ticker: 'XYL' },
    { name: 'Yum! Brands Inc.', ticker: 'YUM' },
    { name: 'Zebra Technologies', ticker: 'ZBRA' },
    { name: 'Zimmer Biomet Holdings', ticker: 'ZBH' },
    { name: 'Zions Bancorporation', ticker: 'ZION' },
    { name: 'Zoetis Inc.', ticker: 'ZTS' }
];

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme
    initializeTheme();

    // Populate company dropdown
    populateCompanyDropdown();

    // Set today's date as default
    const dateInput = document.getElementById('callDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;

    // Load and display calls
    displayCalls();

    // Form submission
    document.getElementById('callForm').addEventListener('submit', handleSaveCall);

    // Tab switching
    setupTabs();

    // Theme toggle
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
});

// Populate company dropdown with S&P 500 companies
function populateCompanyDropdown() {
    const companySelect = document.getElementById('company');
    
    // Sort companies alphabetically by name
    const sortedCompanies = [...SP500_COMPANIES].sort((a, b) => {
        return a.name.localeCompare(b.name);
    });
    
    // Add options to dropdown
    sortedCompanies.forEach(company => {
        const option = document.createElement('option');
        option.value = `${company.name} (${company.ticker})`;
        option.textContent = `${company.name} (${company.ticker})`;
        companySelect.appendChild(option);
    });
}

// Setup tab switching functionality
function setupTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.dataset.tab;

            // Remove active class from all buttons and panels
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));

            // Add active class to clicked button and corresponding panel
            button.classList.add('active');
            document.getElementById(`${targetTab}-panel`).classList.add('active');
        });
    });
}

// Save call
function handleSaveCall(e) {
    e.preventDefault();

    const date = document.getElementById('callDate').value;
    const company = document.getElementById('company').value.trim();
    const transcript = document.getElementById('transcript').value.trim();

    if (!transcript) {
        alert('Please paste a transcript');
        return;
    }

    if (!company) {
        alert('Please enter a company name');
        return;
    }

    // Analyze transcript
    const wordCount = countWords(transcript);
    const duration = extractDuration(transcript);
    const actionItems = countActionItems(transcript);

    // Create call object
    const call = {
        id: Date.now(),
        date: date,
        company: company,
        transcript: transcript,
        wordCount: wordCount,
        duration: duration,
        actionItems: actionItems
    };

    // Save to localStorage
    const calls = loadCalls();
    calls.unshift(call); // Add to beginning
    localStorage.setItem(STORAGE_KEY, JSON.stringify(calls));

    // Clear form
    document.getElementById('transcript').value = '';
    document.getElementById('company').value = '';

    // Refresh display
    displayCalls();

    // Switch to "My Calls" tab
    switchToTab('my-calls');

    // Show success feedback
    const btn = document.querySelector('.btn-primary');
    const originalText = btn.textContent;
    btn.textContent = 'Saved!';
    btn.style.backgroundColor = '#4caf50';
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.backgroundColor = '';
    }, 1500);
}

// Switch to a specific tab
function switchToTab(tabName) {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanels = document.querySelectorAll('.tab-panel');

    // Remove active class from all buttons and panels
    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabPanels.forEach(panel => panel.classList.remove('active'));

    // Add active class to target button and panel
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(`${tabName}-panel`).classList.add('active');
}

// Load calls from localStorage
function loadCalls() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

// Display all calls grouped by company
function displayCalls() {
    const calls = loadCalls();
    const callsList = document.getElementById('callsList');
    const totalCalls = document.getElementById('totalCalls');

    // Update total count
    totalCalls.textContent = `${calls.length} ${calls.length === 1 ? 'call' : 'calls'}`;

    if (calls.length === 0) {
        callsList.innerHTML = '<p class="empty-state">No calls saved yet. Add your first call above!</p>';
        return;
    }

    // Clear existing
    callsList.innerHTML = '';

    // Group calls by company
    const groupedCalls = groupCallsByCompany(calls);

    // Create company groups
    Object.keys(groupedCalls).sort().forEach(company => {
        const companyGroup = createCompanyGroup(company, groupedCalls[company]);
        callsList.appendChild(companyGroup);
    });
}

// Group calls by company
function groupCallsByCompany(calls) {
    const grouped = {};
    calls.forEach(call => {
        // Use "Unknown Company" for calls without a company (backward compatibility)
        const company = call.company || 'Unknown Company';
        if (!grouped[company]) {
            grouped[company] = [];
        }
        grouped[company].push(call);
    });
    return grouped;
}

// Create company group element
function createCompanyGroup(company, companyCalls) {
    const groupDiv = document.createElement('div');
    groupDiv.className = 'company-group';
    
    const groupHeader = document.createElement('div');
    groupHeader.className = 'company-group-header';
    groupHeader.innerHTML = `
        <div class="company-name">${escapeHtml(company)}</div>
        <div class="company-count">${companyCalls.length} ${companyCalls.length === 1 ? 'call' : 'calls'}</div>
        <button class="btn-toggle" aria-label="Toggle group">
            <span class="toggle-icon">▼</span>
        </button>
    `;
    
    const groupContent = document.createElement('div');
    groupContent.className = 'company-group-content';
    
    // Create cards for each call in this company
    companyCalls.forEach(call => {
        const card = createCallCard(call);
        groupContent.appendChild(card);
    });
    
    groupDiv.appendChild(groupHeader);
    groupDiv.appendChild(groupContent);
    
    // Toggle expand/collapse on header click
    groupHeader.addEventListener('click', () => {
        groupDiv.classList.toggle('collapsed');
        const toggleIcon = groupHeader.querySelector('.toggle-icon');
        toggleIcon.textContent = groupDiv.classList.contains('collapsed') ? '▶' : '▼';
    });
    
    return groupDiv;
}

// Create call card element
function createCallCard(call) {
    const card = document.createElement('div');
    card.className = 'call-card';
    card.dataset.id = call.id;

    const formattedDate = formatDate(call.date);
    const formattedDuration = formatDuration(call.duration);

    card.innerHTML = `
        <div class="call-header">
            <div class="call-date">${formattedDate}</div>
            <button class="btn-delete" onclick="deleteCall(${call.id})">Delete</button>
        </div>
        <div class="call-stats">
            <div class="stat-item">
                <span class="stat-label">Words</span>
                <span class="stat-value">${call.wordCount}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Duration</span>
                <span class="stat-value">${formattedDuration}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Action Items</span>
                <span class="stat-value">${call.actionItems}</span>
            </div>
        </div>
        <div class="call-transcript">
            <div class="transcript-text">${escapeHtml(call.transcript)}</div>
        </div>
    `;

    // Toggle expand on click
    card.addEventListener('click', (e) => {
        // Don't toggle if clicking delete button
        if (e.target.classList.contains('btn-delete')) {
            return;
        }
        card.classList.toggle('expanded');
    });

    return card;
}

// Delete call
function deleteCall(id) {
    if (!confirm('Are you sure you want to delete this call?')) {
        return;
    }

    const calls = loadCalls();
    const filtered = calls.filter(call => call.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    displayCalls();
}

// Count words in transcript
function countWords(text) {
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
}

// Extract duration from transcript
function extractDuration(text) {
    // Look for timestamp patterns: HH:MM:SS or MM:SS or M:SS
    const timestampRegex = /(\d{1,2}):(\d{2})(?::(\d{2}))?/g;
    const matches = [...text.matchAll(timestampRegex)];
    
    if (matches.length < 2) {
        // No timestamps found, estimate from word count
        const wordCount = countWords(text);
        // Average speaking speed: ~150 words per minute
        const estimatedMinutes = wordCount / 150;
        return Math.round(estimatedMinutes * 60);
    }

    // Convert timestamps to seconds
    const timestamps = matches.map(match => {
        const hours = match[1] ? parseInt(match[1]) : 0;
        const minutes = parseInt(match[2]);
        const seconds = match[3] ? parseInt(match[3]) : 0;
        return hours * 3600 + minutes * 60 + seconds;
    });

    // Get first and last timestamp
    const firstTime = timestamps[0];
    const lastTime = timestamps[timestamps.length - 1];

    // Duration is difference
    const duration = lastTime - firstTime;
    return duration > 0 ? duration : null;
}

// Count action items in transcript
function countActionItems(text) {
    const lines = text.split('\n');
    const keywords = ['action', 'todo', 'follow up', 'need to', 'will do'];
    let count = 0;

    lines.forEach(line => {
        const lowerLine = line.toLowerCase();
        if (keywords.some(keyword => lowerLine.includes(keyword))) {
            count++;
        }
    });

    return count;
}

// Format date string
function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

// Format duration in seconds to human-readable
function formatDuration(seconds) {
    if (!seconds) return 'N/A';
    
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
        return `${hours}h ${minutes}m`;
    } else if (minutes > 0) {
        return `${minutes}m ${secs}s`;
    } else {
        return `${secs}s`;
    }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Theme management
function initializeTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
    setTheme(savedTheme);
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');
    
    if (theme === 'dark') {
        themeIcon.textContent = '☀️';
    } else {
        themeIcon.textContent = '🌙';
    }
    
    localStorage.setItem(THEME_KEY, theme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

