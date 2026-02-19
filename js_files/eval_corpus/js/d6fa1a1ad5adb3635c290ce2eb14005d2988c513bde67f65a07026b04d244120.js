
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = new Map();
FuzzerInjectionPoint(5);
class C6 extends Map {

}
FuzzerInjectionPoint(7);
const v7 = new C6();
FuzzerInjectionPoint(8);
const v9 = v5.keys;
FuzzerInjectionPoint(9);
const v10 = Reflect.apply(v9, v7, v7);
FuzzerInjectionPoint(10);
v10.return = f0;
FuzzerInjectionPoint(11);
function f11(a12, a13, a14) {
FuzzerInjectionPoint(12);
    return ({ a: v10 }).a;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f11(v9, Reflect, v9);
FuzzerInjectionPoint(15);
f11(v7, f0, C6);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(17);
f11();