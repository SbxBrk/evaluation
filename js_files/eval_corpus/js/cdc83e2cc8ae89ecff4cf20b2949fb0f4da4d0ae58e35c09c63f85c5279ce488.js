
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return (-Infinity).toLocaleString();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Int16Array.valueOf = f1;
FuzzerInjectionPoint(5);
try {
FuzzerInjectionPoint(6);
    eval("sign");
FuzzerInjectionPoint(7);
} catch(e8) {
FuzzerInjectionPoint(8);
    let v9 = e8.stack;
FuzzerInjectionPoint(9);
    Date.parse(v9 += Int16Array);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);