
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 3.5347785733555686;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Int16Array.valueOf = f1;
FuzzerInjectionPoint(5);
try {
FuzzerInjectionPoint(6);
    eval("sign");
FuzzerInjectionPoint(7);
} catch(e7) {
FuzzerInjectionPoint(8);
    let v8 = e7.stack;
FuzzerInjectionPoint(9);
    Date.parse(v8 += Int16Array);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);