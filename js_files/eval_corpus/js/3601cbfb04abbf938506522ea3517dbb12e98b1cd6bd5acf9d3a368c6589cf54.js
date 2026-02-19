
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.defineProperty(ArrayBuffer, "maximumFractionDigits", { value: 4 });
FuzzerInjectionPoint(2);
(11).toLocaleString({}, ArrayBuffer);
FuzzerInjectionPoint(3);