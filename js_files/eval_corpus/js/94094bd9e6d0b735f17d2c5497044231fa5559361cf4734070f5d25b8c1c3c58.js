
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-256n << -256n;
FuzzerInjectionPoint(2);
Uint8Array.h = Uint8Array;
FuzzerInjectionPoint(3);
new Uint8Array(9);
FuzzerInjectionPoint(4);
new Uint8Array(2135);
FuzzerInjectionPoint(5);
new Float64Array(1);
FuzzerInjectionPoint(6);
const v15 = /abc?/musg;
FuzzerInjectionPoint(7);
const v16 = /W/dsgi;
FuzzerInjectionPoint(8);
const v17 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(9);
v17.b = v17;
FuzzerInjectionPoint(10);
v17.slice = v17;

function f18(a19, a20) {
FuzzerInjectionPoint(12);
    a19.flags;
FuzzerInjectionPoint(13);
    a19.flags;
FuzzerInjectionPoint(14);
    a19.dotAll = a19;
FuzzerInjectionPoint(15);
    const v26 = {

        105: a19,

        ...v16,

        __proto__: v16,

        p(a24) {
FuzzerInjectionPoint(20);
            super.d ||= a24;
FuzzerInjectionPoint(21);
            return a19;
FuzzerInjectionPoint(22);
        },

    };
FuzzerInjectionPoint(24);
    v26[105];
FuzzerInjectionPoint(25);
    function F28(a30, a31, a32) {
FuzzerInjectionPoint(26);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
        a32 ?? a32;

        const v34 = a31.dotAll;
FuzzerInjectionPoint(29);
        v34 && v34;
FuzzerInjectionPoint(30);
        this.f = a30;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    new F28(v16, v16);
FuzzerInjectionPoint(33);
    const v37 = new F28(v15, a20, v15);
FuzzerInjectionPoint(34);
    v37.c = v37;
FuzzerInjectionPoint(35);
    v37.f;

}
FuzzerInjectionPoint(37);
Object.defineProperty(f18, "dotAll", { writable: true, enumerable: true, value: 1 });
FuzzerInjectionPoint(38);
const v39 = f18(v16, v16);
FuzzerInjectionPoint(39);
v39 ?? v39;
FuzzerInjectionPoint(40);
const v41 = v15.__proto__;
FuzzerInjectionPoint(41);
f18(v41, f18);
FuzzerInjectionPoint(42);
f18(v41, f18);

%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(44);
f18(v17, v15);

let v45 = "string";
FuzzerInjectionPoint(46);
v45--;