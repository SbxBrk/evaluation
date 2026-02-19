
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
const v3 = new Float32Array(255);
FuzzerInjectionPoint(3);
new Uint32Array(129);
FuzzerInjectionPoint(4);
let v7 = 55;
FuzzerInjectionPoint(5);
v7++;
FuzzerInjectionPoint(6);
new Uint8ClampedArray(v7);
FuzzerInjectionPoint(7);
[654.1281906588868];
FuzzerInjectionPoint(8);
const v15 = [-1.7976931348623157e+308];
FuzzerInjectionPoint(9);
try { v15.keys(); } catch (e) {}
FuzzerInjectionPoint(10);
let v18 = -2019327355;
FuzzerInjectionPoint(11);
v18++;
FuzzerInjectionPoint(12);
function f21(a22, a23) {
FuzzerInjectionPoint(13);
    const v24 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(14);
    const v25 = {};
FuzzerInjectionPoint(15);
    v25.e = v25;
FuzzerInjectionPoint(16);
    function f26(a27) {
FuzzerInjectionPoint(17);
        f21(1000);
FuzzerInjectionPoint(18);
        return a27;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    Object.defineProperty(v25, "set", { configurable: true, enumerable: true, value: f26 });
FuzzerInjectionPoint(21);
    const v30 = [a23,[v18,a23,f26,a23]];
FuzzerInjectionPoint(22);
    try { v30.reduceRight(true); } catch (e) {}
FuzzerInjectionPoint(23);
    try { ("number").blink(); } catch (e) {}
FuzzerInjectionPoint(24);
    const v36 = new Proxy(v24, v25);
FuzzerInjectionPoint(25);
    const v37 = `
FuzzerInjectionPoint(26);
    `;
FuzzerInjectionPoint(27);
    try { v37.fontsize(v3); } catch (e) {}
FuzzerInjectionPoint(28);
    const v39 = { h: true };
FuzzerInjectionPoint(29);
    const v40 = {};
FuzzerInjectionPoint(30);
    function f41(a42, a43, a44) {
FuzzerInjectionPoint(31);
        const v47 = Array(43280);
FuzzerInjectionPoint(32);
        const v48 = { __proto__: v47 };
FuzzerInjectionPoint(33);
        return f41;
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    JSON.parse(JSON.stringify(v39));
FuzzerInjectionPoint(36);
    v36[4] = v36;
FuzzerInjectionPoint(37);
    Symbol.iterator;
FuzzerInjectionPoint(38);
    const v54 = {};
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
try { f21(f21, 1000); } catch (e) {}
FuzzerInjectionPoint(41);