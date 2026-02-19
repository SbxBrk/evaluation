
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
!36876;
FuzzerInjectionPoint(3);
function f8(a9, a10) {
FuzzerInjectionPoint(4);
    const v20 = {

        h: v0,

        o(a12, a13) {
FuzzerInjectionPoint(7);
            let v14;
FuzzerInjectionPoint(8);
            try { v14 = a10(a9, -4096, a9, this, v0); } catch (e) {}
FuzzerInjectionPoint(9);
            v14.__proto__;
FuzzerInjectionPoint(10);
            const v16 = %WasmStruct();
FuzzerInjectionPoint(11);
            return this;
FuzzerInjectionPoint(12);
        },

        b: a9,

    };
FuzzerInjectionPoint(15);
    return v20;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f8(65535, f8(f8(v0, -1066880601), -4096));
FuzzerInjectionPoint(18);
const v24 = [0.29320029455058827,169.47044626769048,293.3291998537377,-1.7976931348623157e+308,2.220446049250313e-16,1.7112838441019946e+308,918.5317832226006];
FuzzerInjectionPoint(19);
function f25(a26, a27) {
FuzzerInjectionPoint(20);
    return a27 in a26;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
Symbol.e = Symbol;
FuzzerInjectionPoint(23);
const v30 = Symbol.toPrimitive;
FuzzerInjectionPoint(24);
v24[v30] = f25;
FuzzerInjectionPoint(25);
function f31() {
FuzzerInjectionPoint(26);
    const v33 = [-21001,255,7555,9007199254740991];
FuzzerInjectionPoint(27);
    let v34 = 4294967296;
FuzzerInjectionPoint(28);
    v34++;
FuzzerInjectionPoint(29);
    try { v34.toPrecision(v24); } catch (e) {}
FuzzerInjectionPoint(30);
    const v42 = {

        valueOf(a38) {
FuzzerInjectionPoint(32);
            a38 ?? a38;
FuzzerInjectionPoint(33);
            for (let v40 = 0; v40 < 5; v40++) {
FuzzerInjectionPoint(34);
                v40 >>> v40;
FuzzerInjectionPoint(35);
            }
FuzzerInjectionPoint(36);
        },

    };
FuzzerInjectionPoint(38);
    const v43 = v42.valueOf();
FuzzerInjectionPoint(39);
    v43 ?? v43;
FuzzerInjectionPoint(40);
    try { new Date(-4096, -4096, Date, v30, 36876, Date, -4096); } catch (e) {}
FuzzerInjectionPoint(41);
    for (let v47 = 0; v47 < 5; v47++) {
FuzzerInjectionPoint(42);
        let v48 = v33[v47];
FuzzerInjectionPoint(43);
        v48--;
FuzzerInjectionPoint(44);
        const v50 = /Aa|bc/mdi;
FuzzerInjectionPoint(45);
        v50.toString = Date;
FuzzerInjectionPoint(46);
        const v51 = v50.constructor;
FuzzerInjectionPoint(47);
        try { new v51(v50, v50); } catch (e) {}
FuzzerInjectionPoint(48);
        v51.e = v51;
FuzzerInjectionPoint(49);
        class C54 extends WeakMap {

        }
FuzzerInjectionPoint(51);
        try { C54.apply(Date, Date); } catch (e) {}
FuzzerInjectionPoint(52);
        [v48];
FuzzerInjectionPoint(53);
    }
FuzzerInjectionPoint(54);
    return -163530867;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
f31.name;
FuzzerInjectionPoint(57);
const v58 = f31();
FuzzerInjectionPoint(58);
v58 / v58;
FuzzerInjectionPoint(59);
f31(v30, v58, 65535);
FuzzerInjectionPoint(60);
%OptimizeMaglevOnNextCall(f31);
FuzzerInjectionPoint(61);
const v61 = f31();
FuzzerInjectionPoint(62);
v61 !== v61;