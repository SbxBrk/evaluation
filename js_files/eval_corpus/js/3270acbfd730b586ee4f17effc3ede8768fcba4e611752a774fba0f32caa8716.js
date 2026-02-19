
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v12 = {

        valueOf(a4, a5) {
FuzzerInjectionPoint(4);
            ("sync").toString();
FuzzerInjectionPoint(5);
            gc({ execution: "sync", type: "minor" });
FuzzerInjectionPoint(6);
            return 2.814193789850467;
FuzzerInjectionPoint(7);
        },

        [1073741824]: 1073741824,

    };
FuzzerInjectionPoint(10);
    return v12;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f0();
FuzzerInjectionPoint(13);
f0[1073741824];
FuzzerInjectionPoint(14);
function f15(a16, a17) {
FuzzerInjectionPoint(15);
    const v29 = {

        d: a17,

        b: f0,

        65536: a16,

        f: v13,

        [f0]: f0,

        ...v13,

        ...a16,

        2: f0,

        a: v13,

        get c() {
FuzzerInjectionPoint(26);
            1073741823 >>> 1073741823;
FuzzerInjectionPoint(27);
            Math.cos(1073741823);
FuzzerInjectionPoint(28);
            a17++;
FuzzerInjectionPoint(29);
            this || a17;
FuzzerInjectionPoint(30);
            let v25 = Math.tan(this);
FuzzerInjectionPoint(31);
            v25++;
FuzzerInjectionPoint(32);
            Math.trunc(a17);
FuzzerInjectionPoint(33);
            a17 << this;
FuzzerInjectionPoint(34);
            return f0;
FuzzerInjectionPoint(35);
        },

    };
FuzzerInjectionPoint(37);
    return v29;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f15(f0, v13);
FuzzerInjectionPoint(40);
const v31 = f15(v13, f0);
FuzzerInjectionPoint(41);
v31[65536] = v31;
FuzzerInjectionPoint(42);
f15(v31, v13);
FuzzerInjectionPoint(43);
121 >>> 121;
FuzzerInjectionPoint(44);
BigInt64Array[97];
FuzzerInjectionPoint(45);
const v39 = new Int16Array(10);
FuzzerInjectionPoint(46);
v39[2] = v39;
FuzzerInjectionPoint(47);
new BigInt64Array(5);
FuzzerInjectionPoint(48);
class C46 {

}
FuzzerInjectionPoint(50);
try { C46.call(536870912); } catch (e) {}
FuzzerInjectionPoint(51);
new C46();