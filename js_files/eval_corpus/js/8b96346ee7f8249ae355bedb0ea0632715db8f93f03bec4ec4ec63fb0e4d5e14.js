
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array();
FuzzerInjectionPoint(2);
new Uint8ClampedArray();
FuzzerInjectionPoint(3);
function F17(a19) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    this.b = a19;
FuzzerInjectionPoint(6);
    this.b = a19;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
for (const v22 of "execution") {
FuzzerInjectionPoint(9);
    gc("async");
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f28() {
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
class C30 {

}
FuzzerInjectionPoint(15);
(1.0).hasOwnProperty(C30);
FuzzerInjectionPoint(16);
const v32 = [33761,268435440,10,-4096,155754991,127,9007199254740992,9012,-9223372036854775807];
FuzzerInjectionPoint(17);
v32[Symbol] = f28;
FuzzerInjectionPoint(18);
let v34 = 0;
FuzzerInjectionPoint(19);
const t18 = 2;
FuzzerInjectionPoint(20);
t18[F17] = "70021641";
FuzzerInjectionPoint(21);
F17.valueOf = f28;
FuzzerInjectionPoint(22);
v32.length;
FuzzerInjectionPoint(23);
const t21 = 3;
FuzzerInjectionPoint(24);
t21.g = 1.0;
FuzzerInjectionPoint(25);
try { Float64Array.at(2); } catch (e) {}
FuzzerInjectionPoint(26);
v34 < 3;
FuzzerInjectionPoint(27);
const t25 = "70021641";
FuzzerInjectionPoint(28);
t25[v32] = -2;
FuzzerInjectionPoint(29);
v34++;