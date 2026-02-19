
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
if ("f") {
FuzzerInjectionPoint(5);
    var a = f1;
FuzzerInjectionPoint(6);
} else {
FuzzerInjectionPoint(7);
    const v5 = !5;
FuzzerInjectionPoint(8);
    +5;
FuzzerInjectionPoint(9);
    Math.cos(v5);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v10 = new Uint32Array(3127);
FuzzerInjectionPoint(12);
function f12() {
FuzzerInjectionPoint(13);
    return v10;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v15 = [-21603.41681207728,0.0,1.0,-4.0,-3.1704553645229616,-2.220446049250313e-16,8.539133097682312e+307,-460.6081428209417];
FuzzerInjectionPoint(16);
function f16(a17, a18) {
FuzzerInjectionPoint(17);
    return v10;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f16(f16, v15);
FuzzerInjectionPoint(20);
function F20() {
FuzzerInjectionPoint(21);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const t22 = 11;
FuzzerInjectionPoint(24);
delete t22[10];
FuzzerInjectionPoint(25);
try {
FuzzerInjectionPoint(26);
const t0 = -0.0;
FuzzerInjectionPoint(27);
t0(F20);
FuzzerInjectionPoint(28);
} catch (e) {}
FuzzerInjectionPoint(29);
-4 | 256;
FuzzerInjectionPoint(30);
let v27 = undefined;
FuzzerInjectionPoint(31);
[v27,f12,...BigInt64Array] = f12();
FuzzerInjectionPoint(32);