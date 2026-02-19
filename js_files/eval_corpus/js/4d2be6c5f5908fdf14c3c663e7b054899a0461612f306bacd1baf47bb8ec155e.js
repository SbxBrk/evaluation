
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Map();
FuzzerInjectionPoint(2);
class C3 extends Map {

}
FuzzerInjectionPoint(4);
const v4 = new C3();
FuzzerInjectionPoint(5);
const v8 = Reflect.apply(v2.keys, v4, v4).map(Uint16Array);
FuzzerInjectionPoint(6);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(7);
    return ({ a: v8 }).a;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f9();
FuzzerInjectionPoint(10);
f9();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(12);
f9(v2, v4, Map);