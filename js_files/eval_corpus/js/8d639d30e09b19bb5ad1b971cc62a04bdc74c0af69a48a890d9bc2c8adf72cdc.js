
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
const v2 = [-1.7976931348623157e+308,-3.9691683430800033,-5.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(3);
Object.defineProperty(v2, "e", { configurable: true, enumerable: true, value: v1 });
FuzzerInjectionPoint(4);
const v3 = [0.5906029154115368];
FuzzerInjectionPoint(5);
function f4(a5) {
FuzzerInjectionPoint(6);
    return -(-663532.7850352083);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v3[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(9);
class C10 {

    [v3] = v2;

}
FuzzerInjectionPoint(12);
const v11 = new C10();
FuzzerInjectionPoint(13);
d8.serializer.serialize(v11);