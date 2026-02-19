
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1000000000.0,-612174.9596532575,1.400162745046439e+308,3.0,NaN,1000000000.0];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    a3[254] = a4;
FuzzerInjectionPoint(4);
    a4--;
FuzzerInjectionPoint(5);
    const v8 = ({}).constructor;
FuzzerInjectionPoint(6);
    v1.includes(a4, [65537,17182]);
FuzzerInjectionPoint(7);
    return v8.preventExtensions(a3);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v12 = f2(v1);
FuzzerInjectionPoint(10);
v12[4] = v12;
FuzzerInjectionPoint(11);
f2(f2);
FuzzerInjectionPoint(12);