
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array();
FuzzerInjectionPoint(2);
const v5 = ~2;
FuzzerInjectionPoint(3);
const v7 = Float32Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(4);
const v8 = new Float32Array();
FuzzerInjectionPoint(5);
try { new v8(256, v7); } catch (e) {}
FuzzerInjectionPoint(6);
let v10;
FuzzerInjectionPoint(7);
try { v10 = new v8(v1, Uint8Array, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(8);
try { v10.findIndex(v5); } catch (e) {}
FuzzerInjectionPoint(9);
function f12() {
FuzzerInjectionPoint(10);
    return 256;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
1 / 1;
FuzzerInjectionPoint(13);
function f16() {
FuzzerInjectionPoint(14);
    const v24 = {

        valueOf(a18) {
FuzzerInjectionPoint(16);
            a18 ?? a18;
FuzzerInjectionPoint(17);
            for (let v20 = 0; v20 < 5; v20++) {
FuzzerInjectionPoint(18);
                v20 | v20;
FuzzerInjectionPoint(19);
                let v22;
FuzzerInjectionPoint(20);
                try { v22 = a18.match(...v20); } catch (e) {}
FuzzerInjectionPoint(21);
                v22 ?? v22;
FuzzerInjectionPoint(22);
            }
FuzzerInjectionPoint(23);
            return f16;
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
    try { v24.valueOf(256); } catch (e) {}
FuzzerInjectionPoint(27);
    const v26 = `
FuzzerInjectionPoint(28);
        function f27(a28, a29) {
FuzzerInjectionPoint(29);
            return f27;
FuzzerInjectionPoint(30);
        }
FuzzerInjectionPoint(31);
        const v30 = f27.constructor;
FuzzerInjectionPoint(32);
        let v31;
FuzzerInjectionPoint(33);
        try { v31 = new v30(v26); } catch (e) {}
FuzzerInjectionPoint(34);
        try { v31(); } catch (e) {}
FuzzerInjectionPoint(35);
    `;
FuzzerInjectionPoint(36);
    eval.d = eval;
FuzzerInjectionPoint(37);
    v26 ?? v26;
FuzzerInjectionPoint(38);
    const v35 = eval(v26);
FuzzerInjectionPoint(39);
    v35 ?? v35;
FuzzerInjectionPoint(40);
    v24.valueOf();
FuzzerInjectionPoint(41);
    return f16;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
try { f16(); } catch (e) {}
FuzzerInjectionPoint(44);
f16();