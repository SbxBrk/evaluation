
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
let v4 = -9007199254740991;
FuzzerInjectionPoint(6);
v4--;
FuzzerInjectionPoint(7);
const v8 = [-2147483647];
FuzzerInjectionPoint(8);
v8 >= v2;
FuzzerInjectionPoint(9);
let v11 = 747332407;
FuzzerInjectionPoint(10);
--v11;
FuzzerInjectionPoint(11);
Math.log2(v11);
FuzzerInjectionPoint(12);
[-2,-65537];
FuzzerInjectionPoint(13);
new Int32Array(Date, Date);
FuzzerInjectionPoint(14);
let v20 = -1311489710;
FuzzerInjectionPoint(15);
function f22() {
FuzzerInjectionPoint(16);
    const v24 = v20--;
FuzzerInjectionPoint(17);
    v24 - v24;
FuzzerInjectionPoint(18);
    function f26(a27, a28, a29, a30) {
FuzzerInjectionPoint(19);
        a30 < a30;
FuzzerInjectionPoint(20);
        const v32 = { 79: a27 };
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f26(v8, v20, v24, 9);
FuzzerInjectionPoint(23);
    f26(v8, -163530867, v24, v20);
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f22();
FuzzerInjectionPoint(26);
f22();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f22);
FuzzerInjectionPoint(28);
f22();
FuzzerInjectionPoint(29);