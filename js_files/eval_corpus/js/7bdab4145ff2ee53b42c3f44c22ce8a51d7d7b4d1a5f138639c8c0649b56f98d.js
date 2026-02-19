
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-5.0,3.0,1000.0];
FuzzerInjectionPoint(2);
/xyz{1,32}/vi;
FuzzerInjectionPoint(3);
/[\c!]/mdsy;
FuzzerInjectionPoint(4);
try { BigInt64Array(); } catch (e) {}
FuzzerInjectionPoint(5);
const v11 = [-195.9747112704382,NaN,639.4777101822372,-0.0,0.02378792146182207];
FuzzerInjectionPoint(6);
v11.copyWithin();
FuzzerInjectionPoint(7);
function f14() {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f14 | f14;
FuzzerInjectionPoint(10);
function f16() {
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v20 = new Uint32Array(3127);
FuzzerInjectionPoint(13);
function f21() {
FuzzerInjectionPoint(14);
    return v20;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f21.g = f21;
FuzzerInjectionPoint(17);
function f22(a23, a24, a25, a26) {
FuzzerInjectionPoint(18);
    return a26;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
Float64Array.prototype;
FuzzerInjectionPoint(21);
let v28 = f22(256, 256, BigInt64Array, v20);
FuzzerInjectionPoint(22);
v28.includes(v11);
FuzzerInjectionPoint(23);
let v30;
FuzzerInjectionPoint(24);
try { v30 = v28.filter(); } catch (e) {}
FuzzerInjectionPoint(25);
v30 ?? v30;
FuzzerInjectionPoint(26);
[v28,f21,...BigInt64Array] = f21();
FuzzerInjectionPoint(27);