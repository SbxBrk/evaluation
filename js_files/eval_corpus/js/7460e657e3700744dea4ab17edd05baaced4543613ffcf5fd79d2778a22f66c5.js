
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-195.9747112704382,NaN,639.4777101822372,-0.0,0.02378792146182207];
FuzzerInjectionPoint(2);
v3[2] = v3;
FuzzerInjectionPoint(3);
v3.fill(-2044956526);
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f7() {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try { f6.forEach(f7); } catch (e) {}
FuzzerInjectionPoint(9);
256 & 256;
FuzzerInjectionPoint(10);
const v13 = new Uint32Array(3127);
FuzzerInjectionPoint(11);
function f14() {
FuzzerInjectionPoint(12);
    return v13;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f15(a16, a17, a18, a19) {
FuzzerInjectionPoint(15);
    a19.constructor;
FuzzerInjectionPoint(16);
    return a19;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
let v21;
FuzzerInjectionPoint(19);
try { v21 = f15(f7, Float64Array, BigUint64Array, f7); } catch (e) {}
FuzzerInjectionPoint(20);
v21.e = v21;
FuzzerInjectionPoint(21);
let v22 = f15(256, 256, BigInt64Array, v13);
FuzzerInjectionPoint(22);
[v22,f14,...BigInt64Array] = f14();
FuzzerInjectionPoint(23);