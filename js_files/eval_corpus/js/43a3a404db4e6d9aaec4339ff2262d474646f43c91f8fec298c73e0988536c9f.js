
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
        v12.trimEnd();
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v26 = {

        p(a16, a17) {
FuzzerInjectionPoint(15);
            v1 ^= 4;
FuzzerInjectionPoint(16);
            const v18 = a17[0];
FuzzerInjectionPoint(17);
            try { v18.link(v8); } catch (e) {}
FuzzerInjectionPoint(18);
            let v20;
FuzzerInjectionPoint(19);
            try { v20 = v18.replace(v4); } catch (e) {}
FuzzerInjectionPoint(20);
            let v21;
FuzzerInjectionPoint(21);
            try { v21 = v20.lastIndexOf(v8); } catch (e) {}
FuzzerInjectionPoint(22);
            const v24 = v18[0].fixed(v18, v4, a17, v9, v21)[2];
FuzzerInjectionPoint(23);
            function f25() {
FuzzerInjectionPoint(24);
            }
FuzzerInjectionPoint(25);
            %OptimizeMaglevOnNextCall(f25);
FuzzerInjectionPoint(26);
            return v24;
FuzzerInjectionPoint(27);
        },

    };
FuzzerInjectionPoint(29);
    let v27;
FuzzerInjectionPoint(30);
    try { v27 = v26.p(); } catch (e) {}
FuzzerInjectionPoint(31);
    v26["p"]("p", "p");
FuzzerInjectionPoint(32);
    return v27;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f7.call(v0, Set, 64, v6);
FuzzerInjectionPoint(35);
f7();
FuzzerInjectionPoint(36);
const v32 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(37);
function f33(a34, a35) {
FuzzerInjectionPoint(38);
    %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(39);
    return f7();
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
v32.toString = f33;
FuzzerInjectionPoint(42);
class C37 extends Set {

    [v32] = v32;

}