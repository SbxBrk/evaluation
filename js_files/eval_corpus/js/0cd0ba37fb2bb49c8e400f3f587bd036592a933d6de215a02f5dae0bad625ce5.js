
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [268435441];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
[v0,v0,f1];
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = new Set();
FuzzerInjectionPoint(8);
function f9() {
FuzzerInjectionPoint(9);
    try {
FuzzerInjectionPoint(10);
        const v12 = new Uint8Array();
FuzzerInjectionPoint(11);
        for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(12);
            const v14 = 3083 % v13;
FuzzerInjectionPoint(13);
            function f15(a16, a17, a18) {
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            v12[v14];
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        const v21 = new Map();
FuzzerInjectionPoint(18);
        for (const v22 of v21) {
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        const v24 = new Int8Array(3083);
FuzzerInjectionPoint(21);
        function F25(a27, a28) {
FuzzerInjectionPoint(22);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
            function f29() {
FuzzerInjectionPoint(24);
                const v31 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(25);
                for (let v32 = 0; v32 < 5; v32++) {
FuzzerInjectionPoint(26);
                    ([v31,-163530867,v31]).pop();
FuzzerInjectionPoint(27);
                }
FuzzerInjectionPoint(28);
            }
FuzzerInjectionPoint(29);
            f29();
FuzzerInjectionPoint(30);
            v24();
FuzzerInjectionPoint(31);
            %OptimizeMaglevOnNextCall(f29);
FuzzerInjectionPoint(32);
            f29();
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
        new F25();
FuzzerInjectionPoint(35);
    } catch(e39) {
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    let [v40] = v8;
FuzzerInjectionPoint(38);
    return f9;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
const v41 = f9();
FuzzerInjectionPoint(41);
f9();
FuzzerInjectionPoint(42);
const v43 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(43);
function f44(a45, a46) {
FuzzerInjectionPoint(44);
    %OptimizeFunctionOnNextCall(v41);
FuzzerInjectionPoint(45);
    v41();
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
v43.toString = f44;
FuzzerInjectionPoint(48);
class C48 extends Set {

    [v43] = v43;

}