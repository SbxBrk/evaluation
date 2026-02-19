
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
    eval("sign");
FuzzerInjectionPoint(3);
} catch(e5) {
FuzzerInjectionPoint(4);
    let v6 = e5.stack;
FuzzerInjectionPoint(5);
    Date.parse(v6 += Int16Array);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);