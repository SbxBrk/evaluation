
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [33178,-1538714954,-536870912,288788482,-4096];
FuzzerInjectionPoint(2);
const v1 = v0.indexOf;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    return v0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(v1, 0, { enumerable: true, set: f2 });
FuzzerInjectionPoint(7);
v1.call(v1);
FuzzerInjectionPoint(8);