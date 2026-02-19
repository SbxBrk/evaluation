
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-40318,268435456,-4096,1053246944,2147483649,9007199254740992];
FuzzerInjectionPoint(2);
let v2 = 2403;
FuzzerInjectionPoint(3);
const v5 = 64 !== 64;
FuzzerInjectionPoint(4);
const v7 = new Set();
FuzzerInjectionPoint(5);
function f8() {
FuzzerInjectionPoint(6);
    let [v9] = v7;
FuzzerInjectionPoint(7);
    const v10 = +v5;
FuzzerInjectionPoint(8);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(9);
        const v13 = ("p").charAt(v10);
FuzzerInjectionPoint(10);
        try { v1.map(v9); } catch (e) {}
FuzzerInjectionPoint(11);
        v13.trimEnd();
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v28 = {

        p(a17, a18) {
FuzzerInjectionPoint(15);
            a18[v9] &= v10;
FuzzerInjectionPoint(16);
            new Int8Array(this);
FuzzerInjectionPoint(17);
            v2 ^= 4;
FuzzerInjectionPoint(18);
            const v20 = a18[0];
FuzzerInjectionPoint(19);
            let v21;
FuzzerInjectionPoint(20);
            try { v21 = v20.link(); } catch (e) {}
FuzzerInjectionPoint(21);
            let v22;
FuzzerInjectionPoint(22);
            try { v22 = v20.replace(v5); } catch (e) {}
FuzzerInjectionPoint(23);
            let v23;
FuzzerInjectionPoint(24);
            try { v23 = v22.lastIndexOf(v10, v20, v5, v20, v21); } catch (e) {}
FuzzerInjectionPoint(25);
            const v26 = v20[0].fixed(v20, v5, a18, v10, v23)[2];
FuzzerInjectionPoint(26);
            function f27() {
FuzzerInjectionPoint(27);
                return this;
FuzzerInjectionPoint(28);
            }
FuzzerInjectionPoint(29);
            %OptimizeMaglevOnNextCall(f27);
FuzzerInjectionPoint(30);
            return v26;
FuzzerInjectionPoint(31);
        },

    };
FuzzerInjectionPoint(33);
    try { v28.p(); } catch (e) {}
FuzzerInjectionPoint(34);
    v28["p"]("p", "p");
FuzzerInjectionPoint(35);
    return Set;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f8.call();
FuzzerInjectionPoint(38);
f8();
FuzzerInjectionPoint(39);
const v34 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(40);
function f35(a36, a37) {
FuzzerInjectionPoint(41);
    %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(42);
    f8();
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
v34.toString = f35;
FuzzerInjectionPoint(45);
class C39 extends Set {

    [v34] = v34;

}