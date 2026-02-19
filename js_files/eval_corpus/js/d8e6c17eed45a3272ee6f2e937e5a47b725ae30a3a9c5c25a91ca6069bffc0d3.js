
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483647,10000];
FuzzerInjectionPoint(2);
const v3 = new Uint32Array();
FuzzerInjectionPoint(3);
const v4 = [13,1,4096,-1288958259,-4294967295,-4294967297,-17381];
FuzzerInjectionPoint(4);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(5);
    a9 ?? a9;
FuzzerInjectionPoint(6);
    a10 ?? a10;
FuzzerInjectionPoint(7);
    const v14 = a11 ?? a11;
FuzzerInjectionPoint(8);
    v14 ?? v14;
FuzzerInjectionPoint(9);
    a9 ?? a9;
FuzzerInjectionPoint(10);
    const v17 = a9 ?? a9;
FuzzerInjectionPoint(11);
    v17 ?? v17;
FuzzerInjectionPoint(12);
    const v19 = a10 ?? a10;
FuzzerInjectionPoint(13);
    const v20 = v19 ?? v19;
FuzzerInjectionPoint(14);
    v20 ?? v20;
FuzzerInjectionPoint(15);
    const v22 = v20 ?? v20;
FuzzerInjectionPoint(16);
    v22 ?? v22;
FuzzerInjectionPoint(17);
    a10 ?? a10;
FuzzerInjectionPoint(18);
    const v25 = BigUint64Array[185];
FuzzerInjectionPoint(19);
    v25 * v25;
FuzzerInjectionPoint(20);
    let v27 = 129;
FuzzerInjectionPoint(21);
    v27--;
FuzzerInjectionPoint(22);
    function f30(a31, a32, a33) {
FuzzerInjectionPoint(23);
        a31 ?? a31;
FuzzerInjectionPoint(24);
        a31 ?? a31;
FuzzerInjectionPoint(25);
        const v36 = a33 ?? a33;
FuzzerInjectionPoint(26);
        v36 ?? v36;
FuzzerInjectionPoint(27);
        const v41 = {

            __proto__: v3,

            0: v17,

            [512]: a10,

            ...v25,

            [BigUint64Array]: a10,

            ...f30,

            get f() {
FuzzerInjectionPoint(35);
                return v27;
FuzzerInjectionPoint(36);
            },

            b: a31,

            h: a32,

            set c(a40) {
FuzzerInjectionPoint(40);
            },

            e: 10,

            a: Int8Array,

            ...a31,

        };
FuzzerInjectionPoint(45);
        return a31;
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
    try { f30(v17, v17, v17); } catch (e) {}
FuzzerInjectionPoint(48);
    a10?.g;
FuzzerInjectionPoint(49);
    Math.clz32(v0);
FuzzerInjectionPoint(50);
    -4294967297 & v17;
FuzzerInjectionPoint(51);
    const v48 = a9 ?? a9;
FuzzerInjectionPoint(52);
    v48 ?? v48;
FuzzerInjectionPoint(53);
    v48 ?? v48;
FuzzerInjectionPoint(54);
    const v51 = a11 ?? a11;
FuzzerInjectionPoint(55);
    v51 ?? v51;
FuzzerInjectionPoint(56);
    v51 ?? v51;
FuzzerInjectionPoint(57);
    const v54 = v51 ?? v51;
FuzzerInjectionPoint(58);
    v54 ?? v54;
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
f8(v4, v4, v3);
FuzzerInjectionPoint(61);
let v57 = f8();
FuzzerInjectionPoint(62);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(63);
f8(v3, Float32Array, v57);
FuzzerInjectionPoint(64);
function f59(a60, a61, a62) {
FuzzerInjectionPoint(65);
    const v63 = -a62;
FuzzerInjectionPoint(66);
    new Float32Array();
FuzzerInjectionPoint(67);
    v57 = a61;
FuzzerInjectionPoint(68);
    [v4,BigUint64Array,a60,v63];
FuzzerInjectionPoint(69);
    return Int8Array;
FuzzerInjectionPoint(70);
}
FuzzerInjectionPoint(71);
f59();
FuzzerInjectionPoint(72);
f59();
FuzzerInjectionPoint(73);
%OptimizeMaglevOnNextCall(f59);
FuzzerInjectionPoint(74);
f59();