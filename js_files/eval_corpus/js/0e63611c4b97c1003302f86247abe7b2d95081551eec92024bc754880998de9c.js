
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
Int32Array.length = Int32Array;
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = new Int32Array();
FuzzerInjectionPoint(7);
v7[32] = v7;
FuzzerInjectionPoint(8);
2713 + 2713;
FuzzerInjectionPoint(9);
function F14(a16, a17, a18) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    a17 ?? a17;
FuzzerInjectionPoint(12);
    a18 ?? a18;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
try { new BigUint64Array(f5, 3615, 255); } catch (e) {}
FuzzerInjectionPoint(15);
7n ^ 7n;
FuzzerInjectionPoint(16);
function f28() {
FuzzerInjectionPoint(17);
    class C29 {

        toString(a31, a32, a33) {
FuzzerInjectionPoint(19);
        }

    }
FuzzerInjectionPoint(21);
    1000000000.0 / 1000000000.0;
FuzzerInjectionPoint(22);
    3127 | 3127;
FuzzerInjectionPoint(23);
    const v39 = new Uint32Array(3127);
FuzzerInjectionPoint(24);
    v39[2532];
FuzzerInjectionPoint(25);
    function f42() {
FuzzerInjectionPoint(26);
        return v39;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    Uint32Array[2] = Uint32Array;
FuzzerInjectionPoint(29);
    new Int32Array();
FuzzerInjectionPoint(30);
    const v48 = new Uint8ClampedArray(6);
FuzzerInjectionPoint(31);
    v48.reverse();
FuzzerInjectionPoint(32);
    let v52;
FuzzerInjectionPoint(33);
    try {
FuzzerInjectionPoint(34);
    const t0 = "a";
FuzzerInjectionPoint(35);
    v52 = t0();
FuzzerInjectionPoint(36);
    } catch (e) {}
FuzzerInjectionPoint(37);
    v52 ?? v52;
FuzzerInjectionPoint(38);
    let v54 = undefined;
FuzzerInjectionPoint(39);
    const v55 = f42();
FuzzerInjectionPoint(40);
    ("copyWithin").replaceAll("copyWithin", "copyWithin");
FuzzerInjectionPoint(41);
    [v54,f42,...BigInt64Array] = v55;
FuzzerInjectionPoint(42);
    for (let v59 = 0; v59 < 5; v59++) {
FuzzerInjectionPoint(43);
        try { Math.expm1(Math); } catch (e) {}
FuzzerInjectionPoint(44);
        let v62 = 2147483647;
FuzzerInjectionPoint(45);
        v62++;
FuzzerInjectionPoint(46);
        const v68 = new Float32Array(127);
FuzzerInjectionPoint(47);
        class C69 {

        }
FuzzerInjectionPoint(49);
        try { C69.apply(C69, v68); } catch (e) {}
FuzzerInjectionPoint(50);
        const v71 = v62--;
FuzzerInjectionPoint(51);
        function f72() {
FuzzerInjectionPoint(52);
            const v76 = {

                p(a74, a75) {
FuzzerInjectionPoint(54);
                },

            };
FuzzerInjectionPoint(56);
            function f78() {
FuzzerInjectionPoint(57);
            }
FuzzerInjectionPoint(58);
        }
FuzzerInjectionPoint(59);
        function f80(a81, a82) {
FuzzerInjectionPoint(60);
        }
FuzzerInjectionPoint(61);
        v71 & v71;
FuzzerInjectionPoint(62);
    }
FuzzerInjectionPoint(63);
    function f84(a85) {
FuzzerInjectionPoint(64);
    }
FuzzerInjectionPoint(65);
    f84.caller;
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
f28();
FuzzerInjectionPoint(68);
f28();
FuzzerInjectionPoint(69);
%OptimizeMaglevOnNextCall(f28);
FuzzerInjectionPoint(70);
f28();