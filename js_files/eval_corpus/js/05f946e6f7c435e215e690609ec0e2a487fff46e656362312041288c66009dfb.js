
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [5.0,4.0,-0.0,2.693276850980931e+307,543.8967149454195,0.16092250170790812,-2.2250738585072014e-308,Infinity,0.5010881350100612];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return gc();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0.toString = f1;
FuzzerInjectionPoint(6);
const v6 = /\p{Script=Greek}/vg;
FuzzerInjectionPoint(7);
Object.defineProperty(v6, "length", { enumerable: true, value: v0 });
FuzzerInjectionPoint(8);
new Int32Array(v6);
FuzzerInjectionPoint(9);