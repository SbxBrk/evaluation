
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v12 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(2);
let v17 = undefined;
FuzzerInjectionPoint(3);
v17 = {};
FuzzerInjectionPoint(4);
for (const v21 in "toTimeString") {
FuzzerInjectionPoint(5);
    function F22(a24, a25, a26) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
        try { this(v17, F22); } catch (e) {}
FuzzerInjectionPoint(8);
        ~a25;
FuzzerInjectionPoint(9);
        this.f = v21;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    new F22(v17, v17);
FuzzerInjectionPoint(12);
    new F22();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new BigInt64Array();
FuzzerInjectionPoint(15);
function f32() {
FuzzerInjectionPoint(16);
    const v41 = {

        valueOf() {
FuzzerInjectionPoint(18);
            this.__defineGetter__;
FuzzerInjectionPoint(19);
            const t0 = "dNd";
FuzzerInjectionPoint(20);
            t0[2699094064] -= v12;
FuzzerInjectionPoint(21);
            new Int16Array();
FuzzerInjectionPoint(22);
        },

        a: 9007199254740992,

        2147483649: -4096,

        get f() {
FuzzerInjectionPoint(26);
        },

    };
FuzzerInjectionPoint(28);
    v41.valueOf(v41, v41);
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
for (let v43 = 0; v43 < 100; v43++) {
FuzzerInjectionPoint(31);
    class C44 {

    }
FuzzerInjectionPoint(33);
    f32();
FuzzerInjectionPoint(34);
}