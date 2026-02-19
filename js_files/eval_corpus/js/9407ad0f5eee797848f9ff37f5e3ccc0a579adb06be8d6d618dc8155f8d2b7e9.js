
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4.0,-Infinity,1.3523353960928092e+308,1e-15,2.4589977158723906e+307,-5.103931756049134,-1.0];
FuzzerInjectionPoint(2);
const v3 = new Float32Array(3354);
FuzzerInjectionPoint(3);
v3[2056] = v3;
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    return v3.sort();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4().set(v0);
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);