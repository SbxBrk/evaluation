
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483647];
FuzzerInjectionPoint(2);
[64,257,1604401561,4294967295];
FuzzerInjectionPoint(3);
[-2,-65537];
FuzzerInjectionPoint(4);
let v3 = 13;
FuzzerInjectionPoint(5);
new Float64Array(v3);
FuzzerInjectionPoint(6);
new Int32Array(v3);
FuzzerInjectionPoint(7);
new Float64Array(13);
FuzzerInjectionPoint(8);
let v12 = -1311489710;
FuzzerInjectionPoint(9);
function f17() {
FuzzerInjectionPoint(10);
    const v19 = v12--;
FuzzerInjectionPoint(11);
    v3--;
FuzzerInjectionPoint(12);
    const v21 = -13;
FuzzerInjectionPoint(13);
    function f22(a23, a24, a25, a26) {
FuzzerInjectionPoint(14);
        return { 79: a23, 234: a23 };
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f22(v0, -6164481, v19, 452);
FuzzerInjectionPoint(17);
    f22(v0, v12, v19, 9);
FuzzerInjectionPoint(18);
    f22(v0, -163530867, v19, v12);
FuzzerInjectionPoint(19);
    function f31(a32, a33, a34) {
FuzzerInjectionPoint(20);
        a34.d = a34;
FuzzerInjectionPoint(21);
        a34 ?? a34;
FuzzerInjectionPoint(22);
        return v21.name;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    f31(v21, Array, f31);
FuzzerInjectionPoint(25);
    return f31;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f17();
FuzzerInjectionPoint(28);
f17();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f17);
FuzzerInjectionPoint(30);
f17(f17, v3);
FuzzerInjectionPoint(31);