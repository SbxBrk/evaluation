
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float64Array(1983);
FuzzerInjectionPoint(2);
const v4 = [4.0,-Infinity,1.3523353960928092e+308,1e-15,2.4589977158723906e+307,-5.103931756049134,-1.0];
FuzzerInjectionPoint(3);
v4.splice("function");
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    return v3.sort();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f6();
FuzzerInjectionPoint(8);
Object.defineProperty(v4, 129, { configurable: true, enumerable: true, get: f6, set: f6 });
FuzzerInjectionPoint(9);
v8.set(v4);
FuzzerInjectionPoint(10);
f6();
FuzzerInjectionPoint(11);