
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.defineProperty(Math, "maximumSignificantDigits", { writable: true, configurable: true, enumerable: true, value: ([536870912,4])[1] });
FuzzerInjectionPoint(2);
([-4.0,1000000000.0,370.4165869704243,-7.276126710574733,4.0,0.1597316824168873]).toLocaleString(undefined, Math);
FuzzerInjectionPoint(3);