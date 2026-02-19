
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = {

        get e() {
FuzzerInjectionPoint(4);
            super[this];
FuzzerInjectionPoint(5);
        },

        a: -25452,

    };
FuzzerInjectionPoint(8);
    v5.e = v5;
FuzzerInjectionPoint(9);
    try { SharedArrayBuffer(-256); } catch (e) {}
FuzzerInjectionPoint(10);
    const v11 = new SharedArrayBuffer(2162, { maxByteLength: 2162 });
FuzzerInjectionPoint(11);
    v11.byteLength = v11;
FuzzerInjectionPoint(12);
    const v13 = new Int16Array(v11);
FuzzerInjectionPoint(13);
    const v14 = v13[1027];
FuzzerInjectionPoint(14);
    v14 === v14;
FuzzerInjectionPoint(15);
    return v5;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v16 = f0();
FuzzerInjectionPoint(18);
const v17 = f0();
FuzzerInjectionPoint(19);
const v19 = new Uint32Array();
FuzzerInjectionPoint(20);
function f21() {
FuzzerInjectionPoint(21);
    return v19;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
let v22 = undefined;
FuzzerInjectionPoint(24);
[v22,f21,...BigInt64Array] = f21();
FuzzerInjectionPoint(25);
function f24(a25, a26, a27) {
FuzzerInjectionPoint(26);
    a25 ?? a25;
FuzzerInjectionPoint(27);
    const v29 = a27 ?? a27;
FuzzerInjectionPoint(28);
    v29 ?? v29;
FuzzerInjectionPoint(29);
    const v31 = { __proto__: BigInt64Array };
FuzzerInjectionPoint(30);
    const v32 = v16.__proto__;
FuzzerInjectionPoint(31);
    const v33 = v32?.__defineSetter__;
FuzzerInjectionPoint(32);
    try { new v33(v32, v17); } catch (e) {}
FuzzerInjectionPoint(33);
    let v35;
FuzzerInjectionPoint(34);
    try { v35 = v32.hasOwnProperty(); } catch (e) {}
FuzzerInjectionPoint(35);
    v35 || v35;
FuzzerInjectionPoint(36);
    try {
FuzzerInjectionPoint(37);
        f0();
FuzzerInjectionPoint(38);
    } catch(e38) {
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    return f21;
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
f24();
FuzzerInjectionPoint(43);
f24();
FuzzerInjectionPoint(44);
%OptimizeFunctionOnNextCall(f24);
FuzzerInjectionPoint(45);
f24();