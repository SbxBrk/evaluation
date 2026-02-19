
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Map();
FuzzerInjectionPoint(2);
class C2 extends Map {

}
FuzzerInjectionPoint(4);
const v3 = new C2();
FuzzerInjectionPoint(5);
const v5 = [v3];
FuzzerInjectionPoint(6);
const v7 = Reflect.apply(v1.keys, v3, v5);
FuzzerInjectionPoint(7);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(8);
    const v12 = { a: v7 };
FuzzerInjectionPoint(9);
    return C2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f8(f8, v3, v1);
FuzzerInjectionPoint(12);
f8();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(14);
f8(Map, Reflect, C2);