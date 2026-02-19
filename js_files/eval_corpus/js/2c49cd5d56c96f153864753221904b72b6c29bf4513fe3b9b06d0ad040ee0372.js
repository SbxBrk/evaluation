
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new WeakMap();
FuzzerInjectionPoint(2);
function f11() {
FuzzerInjectionPoint(3);
    let v13 = -36123;
FuzzerInjectionPoint(4);
    v13 ??= 4096;
FuzzerInjectionPoint(5);
    const v14 = {};
FuzzerInjectionPoint(6);
    const v15 = {

        h: 536870912,

        c: -268435456,

        a: -9223372036854775807,

        [1745034880]: 4096,

        [WeakMap]: f11,

    };
FuzzerInjectionPoint(13);
    v15.c = v15;
FuzzerInjectionPoint(14);
    return v15;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f11.e = f11;
FuzzerInjectionPoint(17);
let v16 = f11();
FuzzerInjectionPoint(18);
v16.h;
FuzzerInjectionPoint(19);
const v18 = [-865879.4747004735];
FuzzerInjectionPoint(20);
function f19() {
FuzzerInjectionPoint(21);
    -163530867 - -163530867;
FuzzerInjectionPoint(22);
    const v22 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(23);
    v22.at();
FuzzerInjectionPoint(24);
    for (let v24 = 0; v24 < 5; v24++) {
FuzzerInjectionPoint(25);
        const v25 = v22[v24];
FuzzerInjectionPoint(26);
        v25 / v25;
FuzzerInjectionPoint(27);
        v16--;
FuzzerInjectionPoint(28);
        [v25];
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    function f30(a31) {
FuzzerInjectionPoint(31);
        a31 ?? a31;
FuzzerInjectionPoint(32);
        const v36 = {

            a: -128,

            a: -163530867,

            ...v18,

            get f() {
FuzzerInjectionPoint(37);
            },

            set asyncDispose(a35) {
FuzzerInjectionPoint(39);
                super[a35] = this;
FuzzerInjectionPoint(40);
            },

        };
FuzzerInjectionPoint(42);
        v36[0] = v36;
FuzzerInjectionPoint(43);
        v36[0] = v36;
FuzzerInjectionPoint(44);
    }
FuzzerInjectionPoint(45);
    const v37 = f30();
FuzzerInjectionPoint(46);
    v37 ?? v37;
FuzzerInjectionPoint(47);
    let v40;
FuzzerInjectionPoint(48);
    try { v40 = new Symbol(v37); } catch (e) {}
FuzzerInjectionPoint(49);
    v40 ?? v40;
FuzzerInjectionPoint(50);
    1 >= 1;
FuzzerInjectionPoint(51);
    const v45 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(52);
    function f46(a47, a48) {
FuzzerInjectionPoint(53);
        return a48;
FuzzerInjectionPoint(54);
    }
FuzzerInjectionPoint(55);
    for (const v50 in f46.constructor) {
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
    try { v45.join(536870912); } catch (e) {}
FuzzerInjectionPoint(58);
    v45[0] = v45;
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
f19();
FuzzerInjectionPoint(61);
f19();
FuzzerInjectionPoint(62);
%OptimizeMaglevOnNextCall(f19);
FuzzerInjectionPoint(63);
f19();