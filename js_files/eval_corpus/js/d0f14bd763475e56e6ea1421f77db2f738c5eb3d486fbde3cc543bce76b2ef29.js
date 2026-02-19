
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [Map];
FuzzerInjectionPoint(2);
const v2 = v1.__proto__;
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    const v5 = [-15,-9007199254740990,-22017,4,-7206,-9];
FuzzerInjectionPoint(5);
    return v5.push(v5, f3, v1, v2, v2);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(v2, 1520290326, { configurable: true, enumerable: true, set: f3 });
FuzzerInjectionPoint(8);
v2[1520290326] = Map;
FuzzerInjectionPoint(9);