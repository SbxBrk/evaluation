
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v3 = 0; v3 < 25; v3++) {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
        return 1073741823;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v6 = [-1000000.0,0.0,0.08230692259550998,-1000000.0,-2.220446049250313e-16,8.717998558827848,-1.7976931348623157e+308,552805.6098406077,-2.220446049250313e-16,-3.0];
FuzzerInjectionPoint(6);
    JSON.parse(JSON.stringify({ 1289516400: v6 }), f4);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);