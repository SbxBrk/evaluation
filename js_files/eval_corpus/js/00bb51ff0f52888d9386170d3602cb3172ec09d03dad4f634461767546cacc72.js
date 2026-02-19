
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array(2275);
FuzzerInjectionPoint(2);
const v5 = new Int16Array(1528);
FuzzerInjectionPoint(3);
new Uint16Array(280, Uint16Array, v5, Uint16Array);
FuzzerInjectionPoint(4);
new Set();
FuzzerInjectionPoint(5);
new Uint8ClampedArray(230);
FuzzerInjectionPoint(6);
new BigInt64Array(256);
FuzzerInjectionPoint(7);
new BigUint64Array(2888);
FuzzerInjectionPoint(8);
function f23(a24, a25) {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v26 = f23();
FuzzerInjectionPoint(11);
function f27() {
FuzzerInjectionPoint(12);
    return 5.810937265033386;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f28() {
FuzzerInjectionPoint(15);
    return {};
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
let v30 = f28();
FuzzerInjectionPoint(18);
const v31 = [-865879.4747004735];
FuzzerInjectionPoint(19);
function f32() {
FuzzerInjectionPoint(20);
    const v34 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(21);
    const v35 = v34.at();
FuzzerInjectionPoint(22);
    for (let v36 = 0; v36 < 5; v36++) {
FuzzerInjectionPoint(23);
        const v37 = v34[v36];
FuzzerInjectionPoint(24);
        v30++;
FuzzerInjectionPoint(25);
        [v37];
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    function f41(a42) {
FuzzerInjectionPoint(28);
        const v46 = {

            a: -128,

            a: -163530867,

            ...v31,

            get f() {
FuzzerInjectionPoint(33);
            },

            set a(a45) {
FuzzerInjectionPoint(35);
                super[a45] = this;
FuzzerInjectionPoint(36);
            },

        };
FuzzerInjectionPoint(38);
        v46[0] = v46;
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    const v47 = f41();
FuzzerInjectionPoint(41);
    try { Symbol(v47, f32, v35); } catch (e) {}
FuzzerInjectionPoint(42);
    const v52 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(43);
    v52[0] = v52;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f32(2.0, f27, f27);
FuzzerInjectionPoint(46);
f32(v26, Int32Array);
FuzzerInjectionPoint(47);
%OptimizeMaglevOnNextCall(f32);
FuzzerInjectionPoint(48);
f32();