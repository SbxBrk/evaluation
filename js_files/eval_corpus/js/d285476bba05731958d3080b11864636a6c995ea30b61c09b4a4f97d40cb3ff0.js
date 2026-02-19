
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static n(a5) {
FuzzerInjectionPoint(3);
        try { ("Ly").trimLeft(); } catch (e) {}
FuzzerInjectionPoint(4);
        super.g = "dotAll";
FuzzerInjectionPoint(5);
        try { ("dotAll").concat("Ly"); } catch (e) {}
FuzzerInjectionPoint(6);
        return "NaN";
FuzzerInjectionPoint(7);
    }

    static #g = "dotAll";

    2 = "NaN";

    #h = "Ly";

    16;

}
FuzzerInjectionPoint(13);
const v8 = C3?.call;
FuzzerInjectionPoint(14);
try { new v8("NaN"); } catch (e) {}
FuzzerInjectionPoint(15);
new C3();
FuzzerInjectionPoint(16);
new C3();
FuzzerInjectionPoint(17);
typeof "NaN";
FuzzerInjectionPoint(18);
const v14 = {};
FuzzerInjectionPoint(19);
const v15 = {};
FuzzerInjectionPoint(20);
const v16 = {};
FuzzerInjectionPoint(21);
function f17(a18, a19) {
FuzzerInjectionPoint(22);
    const v20 = {};
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v21 = {};
FuzzerInjectionPoint(25);
function f22() {
FuzzerInjectionPoint(26);
    const v27 = {

        get d() {
FuzzerInjectionPoint(28);
            super.b;
FuzzerInjectionPoint(29);
        },

        o(a26) {
FuzzerInjectionPoint(31);
        },

    };
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
function f28() {
FuzzerInjectionPoint(35);
    for (let v29 = 0; v29 < 5; v29++) {
FuzzerInjectionPoint(36);
        let [,v31,v32,v33] = [536870912,4];
FuzzerInjectionPoint(37);
        v31 % v31;
FuzzerInjectionPoint(38);
        v33 ?? v33;
FuzzerInjectionPoint(39);
        const v36 = f22();
FuzzerInjectionPoint(40);
        v36 ?? v36;
FuzzerInjectionPoint(41);
        f22();
FuzzerInjectionPoint(42);
        f22();
FuzzerInjectionPoint(43);
        %OptimizeMaglevOnNextCall(f22);
FuzzerInjectionPoint(44);
        v29 || v29;
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
const v42 = f28();
FuzzerInjectionPoint(48);
v42 ?? v42;
FuzzerInjectionPoint(49);
try { BigInt64Array(f28, "object", f28); } catch (e) {}
FuzzerInjectionPoint(50);
const v47 = new BigInt64Array(1);
FuzzerInjectionPoint(51);
v47[0] = v47;
FuzzerInjectionPoint(52);
new Float32Array(1000);
FuzzerInjectionPoint(53);
4096 ^ 4096;
FuzzerInjectionPoint(54);
new BigInt64Array(4096);
FuzzerInjectionPoint(55);
const v55 = f28();
FuzzerInjectionPoint(56);
v55 ?? v55;
FuzzerInjectionPoint(57);
%OptimizeMaglevOnNextCall(f28);
FuzzerInjectionPoint(58);
f28();