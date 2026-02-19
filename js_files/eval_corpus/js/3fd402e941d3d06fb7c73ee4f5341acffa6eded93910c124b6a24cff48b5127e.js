
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([0.2852164693318586,-3.0,-1.7976931348623157e+308,9.98974569791675,Infinity,-2.2250738585072014e-308,1000000000000.0,-1.0]).toLocaleString();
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