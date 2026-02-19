
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [4.0,-Infinity,1.3523353960928092e+308,1e-15,2.4589977158723906e+307,-5.103931756049134,-1.0];
FuzzerInjectionPoint(2);
v1[4] = v1;
FuzzerInjectionPoint(3);
v1[44] = 128;
FuzzerInjectionPoint(4);
const v4 = new Float32Array(3354);
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    return v4.sort();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = f5();
FuzzerInjectionPoint(9);
Object.defineProperty(v1, 129, { configurable: true, enumerable: true, get: f5, set: f5 });
FuzzerInjectionPoint(10);
v7.set(v1);
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);