
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const v7 = f2();
FuzzerInjectionPoint(5);
    const v8 = [341.48219581297667,-Infinity,-4.0,0.12241744615521422,-538616.9441243806,-2.220446049250313e-16];
FuzzerInjectionPoint(6);
    function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(7);
        return a14;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v17 = f12(v8, -1199707794);
FuzzerInjectionPoint(10);
    const v18 = f12(v8, 1792893264);
FuzzerInjectionPoint(11);
    const v19 = [-9.748517953184995e+306,5.0,3.0,-1.540873150155452,2.0,0.17677200236301194,1e-15];
FuzzerInjectionPoint(12);
    class C20 {

    }
FuzzerInjectionPoint(14);
    for (let v22 = 0; v22 < 25; v22++) {
FuzzerInjectionPoint(15);
        for (let v23 = 0; v23 < 25; v23++) {
FuzzerInjectionPoint(16);
            const v29 = {

                toString(a25, a26, a27, a28) {
FuzzerInjectionPoint(18);
                },

            };
FuzzerInjectionPoint(20);
            v29.d = 7;
FuzzerInjectionPoint(21);
            const v30 = {};
FuzzerInjectionPoint(22);
            v30.d = 7;
FuzzerInjectionPoint(23);
            v30.c = v23;
FuzzerInjectionPoint(24);
            const v31 = {};
FuzzerInjectionPoint(25);
            v31.d = 7;
FuzzerInjectionPoint(26);
            v31.c = v23;
FuzzerInjectionPoint(27);
            v31.e = v22;
FuzzerInjectionPoint(28);
            const v32 = {};
FuzzerInjectionPoint(29);
            v32.d = 7;
FuzzerInjectionPoint(30);
            v32.c = v23;
FuzzerInjectionPoint(31);
            v32.e = Math;
FuzzerInjectionPoint(32);
            Math[v17 + v23] = v23;
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    ~C20;
FuzzerInjectionPoint(36);
    v19[Math];
FuzzerInjectionPoint(37);
    f12 = v18;
FuzzerInjectionPoint(38);
    v8 != v19;
FuzzerInjectionPoint(39);
    v7 >>> v7;
FuzzerInjectionPoint(40);
    function f38(a39) {
FuzzerInjectionPoint(41);
        const t40 = {};
FuzzerInjectionPoint(42);
        t40.b = -163530867;
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    f38();
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
f0();
FuzzerInjectionPoint(47);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(48);
f0();