
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4.0,-Infinity,1.3523353960928092e+308,1e-15,2.4589977158723906e+307,-5.103931756049134,-1.0];
FuzzerInjectionPoint(2);
v0[0] = v0;
FuzzerInjectionPoint(3);
const v3 = new Float32Array(3354);
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    return v3.sort();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = f4();
FuzzerInjectionPoint(8);
Object.defineProperty(v0, 129, { configurable: true, enumerable: true, get: f4, set: f4 });
FuzzerInjectionPoint(9);
v6.set(v0);
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);