
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 extends f0 {

}
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    return {};
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
let v5 = f3();
FuzzerInjectionPoint(9);
const v6 = [-865879.4747004735];
FuzzerInjectionPoint(10);
const v9 = new Float32Array(Float32Array);
FuzzerInjectionPoint(11);
function f10() {
FuzzerInjectionPoint(12);
    const v12 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(13);
    v12.at(BigUint64Array);
FuzzerInjectionPoint(14);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(15);
        v14 - v14;
FuzzerInjectionPoint(16);
        const v16 = v12[v14];
FuzzerInjectionPoint(17);
        v5--;
FuzzerInjectionPoint(18);
        const v18 = [v16];
FuzzerInjectionPoint(19);
        v18[0];
FuzzerInjectionPoint(20);
        v18[0];
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    function f22(a23) {
FuzzerInjectionPoint(23);
        a23 / a23;
FuzzerInjectionPoint(24);
        const v28 = {

            a: -4294967295,

            a: -163530867,

            ...v6,

            get f() {
FuzzerInjectionPoint(29);
            },

            set b(a27) {
FuzzerInjectionPoint(31);
                super[a27] = this;
FuzzerInjectionPoint(32);
            },

        };
FuzzerInjectionPoint(34);
        v28[0] = v28;
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    f22(-4294967295);
FuzzerInjectionPoint(37);
    try { new Symbol(); } catch (e) {}
FuzzerInjectionPoint(38);
    try { new Uint8ClampedArray(v9, Uint8ClampedArray, "Mu"); } catch (e) {}
FuzzerInjectionPoint(39);
    1 !== 1;
FuzzerInjectionPoint(40);
    const v36 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(41);
    v36[0] = v36;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
f10();
FuzzerInjectionPoint(44);
f10();
FuzzerInjectionPoint(45);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(46);
f10();