
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(127);
FuzzerInjectionPoint(2);
new BigInt64Array(220);
FuzzerInjectionPoint(3);
const v8 = new Uint8ClampedArray(257);
FuzzerInjectionPoint(4);
try { v8.join(); } catch (e) {}
FuzzerInjectionPoint(5);
const v10 = [-1000000000000.0,-1000000000.0,1e-15,-891566.8019425407,1.0,0.11443528487529742,1000000000.0,38380.73319759313,-2.220446049250313e-16];
FuzzerInjectionPoint(6);
for (let v11 = 0; v11 < 25; v11++) {
FuzzerInjectionPoint(7);
    v2["p" + v11] = v11;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
try { v10.toReversed(); } catch (e) {}
FuzzerInjectionPoint(10);
function F18(a20, a21, a22, a23) {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    try { a22.setFullYear(a22, a20, 573862550n); } catch (e) {}
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F18("function", "bigint", v10);
FuzzerInjectionPoint(15);
[-410533.29831090185,0.18299596178841626];
FuzzerInjectionPoint(16);
const v27 = [0.29320029455058827,169.47044626769048,293.3291998537377,-1.7976931348623157e+308,2.220446049250313e-16,1.7112838441019946e+308,918.5317832226006];
FuzzerInjectionPoint(17);
try { v27.every(); } catch (e) {}
FuzzerInjectionPoint(18);
function f29() {
FuzzerInjectionPoint(19);
    function f31(a32) {
FuzzerInjectionPoint(20);
        const v33 = {};
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    const v34 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(23);
    const v37 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(24);
    v37.length = v37;
FuzzerInjectionPoint(25);
    const v38 = v37.call(4294967296);
FuzzerInjectionPoint(26);
    try { v38.toPrecision(v27); } catch (e) {}
FuzzerInjectionPoint(27);
    const v40 = [4294967296,4294967296];
FuzzerInjectionPoint(28);
    const v49 = {

        valueOf(a42) {
FuzzerInjectionPoint(30);
            Object.defineProperty([-596992.2717851705,1.3656356845740762e+308], 102, { writable: true, configurable: true, enumerable: true, value: 127 });
FuzzerInjectionPoint(31);
            let v45 = 1.821795989686298e+307;
FuzzerInjectionPoint(32);
            for (let v46 = 0; v46 < 5; v46++) {
FuzzerInjectionPoint(33);
                try { ("toSorted").match(...v46); } catch (e) {}
FuzzerInjectionPoint(34);
                --v45;
FuzzerInjectionPoint(35);
            }
FuzzerInjectionPoint(36);
            %VerifyType(v40);
FuzzerInjectionPoint(37);
        },

    };
FuzzerInjectionPoint(39);
    v49.valueOf();
FuzzerInjectionPoint(40);
    function f51(a52, a53) {
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    Date.UTC();
FuzzerInjectionPoint(43);
    for (let v58 = 0; v58 < 5; v58++) {
FuzzerInjectionPoint(44);
        const v59 = v34[v58];
FuzzerInjectionPoint(45);
        const v61 = /Aa|bc/mdi.constructor;
FuzzerInjectionPoint(46);
        v61.$4 = v61;
FuzzerInjectionPoint(47);
        class C63 extends WeakMap {

        }
FuzzerInjectionPoint(49);
        [v59,-163530867,v59];
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
f29();
FuzzerInjectionPoint(53);
f29();
FuzzerInjectionPoint(54);
%OptimizeMaglevOnNextCall(f29);
FuzzerInjectionPoint(55);
f29();