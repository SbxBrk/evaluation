
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(1983);
FuzzerInjectionPoint(2);
const v3 = [4.0,-Infinity,1.3523353960928092e+308,1e-15,2.4589977158723906e+307,-5.103931756049134,-1.0];
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    const v5 = v2.sort();
FuzzerInjectionPoint(5);
    v5.reverse(v3, v5, Float64Array, v5);
FuzzerInjectionPoint(6);
    return v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = f4();
FuzzerInjectionPoint(9);
Object.defineProperty(v3, 129, { configurable: true, enumerable: true, get: f4, set: f4 });
FuzzerInjectionPoint(10);
v7.set(v3);
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);