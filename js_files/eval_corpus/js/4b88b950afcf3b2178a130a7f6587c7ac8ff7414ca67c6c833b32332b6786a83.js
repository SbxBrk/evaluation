
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.defineProperty(Math, "maximumSignificantDigits", { writable: true, configurable: true, enumerable: true, value: ([536870912,4])[1] });
FuzzerInjectionPoint(2);
([-1000000000000.0,-1.7976931348623157e+308,-1.0045152739353847e+308,363752.1071865526,1.7976931348623157e+308,1000.0,-278833.5581157992,1e-15]).toLocaleString(undefined, Math);
FuzzerInjectionPoint(3);