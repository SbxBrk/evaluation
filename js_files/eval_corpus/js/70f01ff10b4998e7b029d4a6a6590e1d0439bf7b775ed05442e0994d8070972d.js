
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8Array.numeric = 4294967295;
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v8 = ("undefined").constructor;
FuzzerInjectionPoint(4);
    function f9() {
FuzzerInjectionPoint(5);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        function F11() {
FuzzerInjectionPoint(8);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        const v13 = new F11();
FuzzerInjectionPoint(11);
        const v15 = v13.__proto__;
FuzzerInjectionPoint(12);
        for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(13);
            try { v15(v15, v16, F11, v16, v16); } catch (e) {}
FuzzerInjectionPoint(14);
            const t13 = "toString";
FuzzerInjectionPoint(15);
            t13.length = v16;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        return "toString";
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f9();
FuzzerInjectionPoint(20);
    f9();
FuzzerInjectionPoint(21);
    %OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(22);
    f9();
FuzzerInjectionPoint(23);
    const v22 = v8.fromCharCode(undefined).concat(a4);
FuzzerInjectionPoint(24);
    [-6,129,-6,-9007199254740992,-58283];
FuzzerInjectionPoint(25);
    v22.localeCompare(a5, a4, Uint8Array);
FuzzerInjectionPoint(26);
    return Uint8Array;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f2(f2, f2, f2);
FuzzerInjectionPoint(29);