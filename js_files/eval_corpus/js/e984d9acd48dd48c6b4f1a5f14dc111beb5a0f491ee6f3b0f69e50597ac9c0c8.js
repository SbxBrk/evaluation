
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = [-1000000000.0,-612174.9596532575,1.400162745046439e+308,3.0,NaN,1000000000.0];
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    const v8 = ({}).constructor;
FuzzerInjectionPoint(6);
    v2.includes(a6, [-15,65536,-9223372036854775808]);
FuzzerInjectionPoint(7);
    v8.seal(a4);
FuzzerInjectionPoint(8);
    v2.length = 19140;
FuzzerInjectionPoint(9);
    return a5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const t10 = f3(v2, f3(f3, f3));
FuzzerInjectionPoint(12);
t10(C1, -519778.81880817714, -519778.81880817714);