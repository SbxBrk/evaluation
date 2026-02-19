
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([0.5003669204848559,-2.2250738585072014e-308,703.1297373486093,Infinity]).toLocaleString();
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
    eval("sign");
FuzzerInjectionPoint(4);
} catch(e6) {
FuzzerInjectionPoint(5);
    let v7 = e6.stack;
FuzzerInjectionPoint(6);
    Date.parse(v7 += v1);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);