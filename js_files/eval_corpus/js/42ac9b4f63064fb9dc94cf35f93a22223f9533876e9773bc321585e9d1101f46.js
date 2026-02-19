
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        let v4 = v2 / v2;
FuzzerInjectionPoint(5);
        v4--;
FuzzerInjectionPoint(6);
        [v2];
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f8(a9) {
FuzzerInjectionPoint(9);
        a9 ?? a9;
FuzzerInjectionPoint(10);
        const v14 = {

            a: -128,

            a: -163530867,

            get f() {
FuzzerInjectionPoint(14);
            },

            set asyncDispose(a13) {
FuzzerInjectionPoint(16);
                super[a13] = this;
FuzzerInjectionPoint(17);
            },

        };
FuzzerInjectionPoint(19);
        v14[0] = v14;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    const v15 = f8();
FuzzerInjectionPoint(22);
    v15 ?? v15;
FuzzerInjectionPoint(23);
    let v18;
FuzzerInjectionPoint(24);
    try { v18 = Symbol(v15); } catch (e) {}
FuzzerInjectionPoint(25);
    v18 ?? v18;
FuzzerInjectionPoint(26);
    function f21(a22, a23) {
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    for (const v25 in f21.constructor) {
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    const t29 = 1;
FuzzerInjectionPoint(31);
    t29[0] = 1;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f0();
FuzzerInjectionPoint(34);
f0();
FuzzerInjectionPoint(35);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(36);
f0();