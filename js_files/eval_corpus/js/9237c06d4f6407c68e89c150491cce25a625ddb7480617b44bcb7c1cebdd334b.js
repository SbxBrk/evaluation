
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1e-15,832834.6262993959,Infinity];
FuzzerInjectionPoint(2);
const v1 = v0.toLocaleString();
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
    let v5 = eval("sign");
FuzzerInjectionPoint(5);
    v5 = v0;
FuzzerInjectionPoint(6);
} catch(e6) {
FuzzerInjectionPoint(7);
    let v7 = e6.stack;
FuzzerInjectionPoint(8);
    Date.parse(v7 += v1);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);