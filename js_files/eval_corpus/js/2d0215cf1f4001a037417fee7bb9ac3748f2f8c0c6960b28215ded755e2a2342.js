
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-865879.4747004735];
FuzzerInjectionPoint(2);
const v1 = v0.__proto__;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    return v1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f3(a4) {
FuzzerInjectionPoint(7);
    return v0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v1, 1, { configurable: true, get: f2, set: f3 });
FuzzerInjectionPoint(10);
v1.pop(v0);
FuzzerInjectionPoint(11);
v1.pop();
FuzzerInjectionPoint(12);
v0.push();
FuzzerInjectionPoint(13);