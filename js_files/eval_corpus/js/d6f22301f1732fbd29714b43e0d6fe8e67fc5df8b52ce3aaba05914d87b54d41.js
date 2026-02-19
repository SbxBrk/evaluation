
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = delete Int8Array?.a;
FuzzerInjectionPoint(2);
var f = Int8Array;
FuzzerInjectionPoint(3);
const v7 = new f(v5, 1190, v5);
FuzzerInjectionPoint(4);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(5);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(6);
        const v15 = new Uint8ClampedArray(v13, a10, v13);
FuzzerInjectionPoint(7);
        const v16 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
        const v17 = v16 >>> v16;
FuzzerInjectionPoint(9);
        for (let v18 = 0; v18 < 5; v18++) {
FuzzerInjectionPoint(10);
            v18++;
FuzzerInjectionPoint(11);
            v15[v17] = v18;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f9;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
gc();
FuzzerInjectionPoint(17);
new Int8Array(1190);
FuzzerInjectionPoint(18);
const v23 = /abc?/musg;
FuzzerInjectionPoint(19);
const v24 = /W/dsgi;
FuzzerInjectionPoint(20);
Object.defineProperty(v24, "f", { value: gc });
FuzzerInjectionPoint(21);
function f25(a26, a27) {
FuzzerInjectionPoint(22);
    a26.f = a27;
FuzzerInjectionPoint(23);
    const v28 = a26.flags;
FuzzerInjectionPoint(24);
    v28.codePointAt(v28);
FuzzerInjectionPoint(25);
    a27.f;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f25(v24, v24);
FuzzerInjectionPoint(28);
f25(v23.__proto__, f25);
FuzzerInjectionPoint(29);
new Uint8ClampedArray(3129);
FuzzerInjectionPoint(30);
new Uint8ClampedArray(67);
FuzzerInjectionPoint(31);
for (const v40 in "2") {
FuzzerInjectionPoint(32);
    try {
FuzzerInjectionPoint(33);
    } catch(e42) {
FuzzerInjectionPoint(34);
    } finally {
FuzzerInjectionPoint(35);
        let v43;
FuzzerInjectionPoint(36);
        try {
FuzzerInjectionPoint(37);
        const t0 = "MIN_VALUE";
FuzzerInjectionPoint(38);
        v43 = t0("2", v40, v40, "MIN_VALUE");
FuzzerInjectionPoint(39);
        } catch (e) {}
FuzzerInjectionPoint(40);
        v43 ?? v43;
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
/a|bc[a{0,1}?]/mudiy;
FuzzerInjectionPoint(44);
/foo[z]*/vsgiy;
FuzzerInjectionPoint(45);
/jt(?=)/vgy;
FuzzerInjectionPoint(46);
const v48 = [];
FuzzerInjectionPoint(47);
function f49() {
FuzzerInjectionPoint(48);
    for (const v51 in v48) {
FuzzerInjectionPoint(49);
        Array[v51];
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
    v48.c = Uint8Array;
FuzzerInjectionPoint(52);
    return Array;
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
f49();
FuzzerInjectionPoint(55);
function f55() {
FuzzerInjectionPoint(56);
    const v68 = {

        816: -9223372036854775808,

        get d() {
FuzzerInjectionPoint(59);
            for (const v59 of v7) {
FuzzerInjectionPoint(60);
                try {
FuzzerInjectionPoint(61);
                    const t2 = Array();
FuzzerInjectionPoint(62);
                    t2[103] = -0.0;
FuzzerInjectionPoint(63);
                    f55();
FuzzerInjectionPoint(64);
                } catch(e65) {
FuzzerInjectionPoint(65);
                }
FuzzerInjectionPoint(66);
            }
FuzzerInjectionPoint(67);
            return -1000000000000.0;
FuzzerInjectionPoint(68);
        },

        __proto__: f55,

        a: 67,

        maxByteLength: 3129,

        maxByteLength: -9223372036854775808,

        valueOf(a67) {
FuzzerInjectionPoint(74);
            return v48;
FuzzerInjectionPoint(75);
        },

    };
FuzzerInjectionPoint(77);
    return v68;
FuzzerInjectionPoint(78);
}
FuzzerInjectionPoint(79);
f55();
FuzzerInjectionPoint(80);
f55();
FuzzerInjectionPoint(81);
%OptimizeFunctionOnNextCall(f55);
FuzzerInjectionPoint(82);
f55();