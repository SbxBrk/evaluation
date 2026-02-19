
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-40318,268435456,-4096,1053246944,2147483649,9007199254740992];
FuzzerInjectionPoint(2);
let v1 = 2403;
FuzzerInjectionPoint(3);
const v4 = 64 !== 64;
FuzzerInjectionPoint(4);
const v6 = new Set();
FuzzerInjectionPoint(5);
function f7() {
FuzzerInjectionPoint(6);
    let [v8] = v6;
FuzzerInjectionPoint(7);
    const v9 = +v4;
FuzzerInjectionPoint(8);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(9);
        const v12 = ("p").charAt(v9);
FuzzerInjectionPoint(10);
        try { v0.map(v8); } catch (e) {}
FuzzerInjectionPoint(11);
        try { v12.trimEnd(); } catch (e) {}
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v25 = {

        p(a16, a17) {
FuzzerInjectionPoint(15);
            v1 ^= 4;
FuzzerInjectionPoint(16);
            const v18 = a17[0];
FuzzerInjectionPoint(17);
            let v19;
FuzzerInjectionPoint(18);
            try { v19 = v18.link(v8); } catch (e) {}
FuzzerInjectionPoint(19);
            let v20;
FuzzerInjectionPoint(20);
            try { v20 = v18.replace(v4, v19); } catch (e) {}
FuzzerInjectionPoint(21);
            try { v20.lastIndexOf(v8); } catch (e) {}
FuzzerInjectionPoint(22);
            const v22 = v18[0];
FuzzerInjectionPoint(23);
            return v22.fixed(v20, v18, a16, v22, v19)[2];
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
    try { v25.p(v8); } catch (e) {}
FuzzerInjectionPoint(27);
    return v25["p"]("p", "p");
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f7.call();
FuzzerInjectionPoint(30);
f7();
FuzzerInjectionPoint(31);
const v31 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(32);
function f32(a33, a34) {
FuzzerInjectionPoint(33);
    %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(34);
    f7();
FuzzerInjectionPoint(35);
    return a33;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
v31.toString = f32;
FuzzerInjectionPoint(38);
class C36 extends Set {

    [v31] = v31;

}