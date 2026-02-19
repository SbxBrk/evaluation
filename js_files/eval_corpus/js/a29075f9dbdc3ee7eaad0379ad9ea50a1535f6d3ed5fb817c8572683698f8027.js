
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4294967296,-688530362,4294967295,268435440];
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
        let v13;
FuzzerInjectionPoint(11);
        try { v13 = v0.map(v8); } catch (e) {}
FuzzerInjectionPoint(12);
        try { v12.trimEnd(v13); } catch (e) {}
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v25 = {

        p(a16, a17) {
FuzzerInjectionPoint(16);
            v1 ^= 4;
FuzzerInjectionPoint(17);
            const v18 = a17[0];
FuzzerInjectionPoint(18);
            try { v18.link(); } catch (e) {}
FuzzerInjectionPoint(19);
            let v20;
FuzzerInjectionPoint(20);
            try { v20 = v18.replace(v4); } catch (e) {}
FuzzerInjectionPoint(21);
            try { v20.lastIndexOf(v8); } catch (e) {}
FuzzerInjectionPoint(22);
            return v18[0].fixed()[2];
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    try { v25.p(v4); } catch (e) {}
FuzzerInjectionPoint(26);
    return v25["p"]("p", "p");
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v29 = f7.call();
FuzzerInjectionPoint(29);
f7();
FuzzerInjectionPoint(30);
const v31 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(31);
function f32(a33, a34) {
FuzzerInjectionPoint(32);
    %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(33);
    f7();
FuzzerInjectionPoint(34);
    return v29;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
v31.toString = f32;
FuzzerInjectionPoint(37);
class C36 extends Set {

    [v31] = v31;

}