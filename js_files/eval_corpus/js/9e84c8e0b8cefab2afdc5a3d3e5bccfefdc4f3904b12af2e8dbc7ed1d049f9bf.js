
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array();
FuzzerInjectionPoint(2);
v1.keys();
FuzzerInjectionPoint(3);
([-1.0])[0];
FuzzerInjectionPoint(4);
([-510545.8560286926,2.2250738585072014e-308,1000000.0,-0.0]).flat();
FuzzerInjectionPoint(5);
function f7() {
FuzzerInjectionPoint(6);
    const v10 = ({ a: -4294967295 }).a;
FuzzerInjectionPoint(7);
    -v10;
FuzzerInjectionPoint(8);
    -v10;
FuzzerInjectionPoint(9);
    const v13 = v10 & v10;
FuzzerInjectionPoint(10);
    -v13;
FuzzerInjectionPoint(11);
    -v13;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f7();
FuzzerInjectionPoint(14);
f7();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(16);
f7();
FuzzerInjectionPoint(17);