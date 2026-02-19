
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v3 in d8) {
FuzzerInjectionPoint(2);
    const v4 = d8[v3];
FuzzerInjectionPoint(3);
    try { v4(); } catch (e) {}
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = new Set();
FuzzerInjectionPoint(6);
const v9 = [v8];
FuzzerInjectionPoint(7);
[10000,v9,12,v9,v9];
FuzzerInjectionPoint(8);
[-8];
FuzzerInjectionPoint(9);
[120602.25808941433,-619194.5229650445,-482.7308528538274,-1000000000.0,-Infinity,-1.7976931348623157e+308,-900.3613691147847,737093.0311857876,-1000.0];
FuzzerInjectionPoint(10);
[-234967.4617774305,-Infinity,NaN,772.7960283346847,NaN,0.7166392385136252,-4.1320503240074125];
FuzzerInjectionPoint(11);
[-1000000000.0,-7.62538293779298e+307];
FuzzerInjectionPoint(12);
function f21(a22, a23) {
FuzzerInjectionPoint(13);
    const v24 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(14);
    const v25 = {};
FuzzerInjectionPoint(15);
    function f26(a27) {
FuzzerInjectionPoint(16);
        f21(1000, -2019327355);
FuzzerInjectionPoint(17);
        return v25;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    Object.defineProperty(v25, "set", { configurable: true, enumerable: true, value: f26 });
FuzzerInjectionPoint(20);
    const v30 = new Proxy(v24, v25);
FuzzerInjectionPoint(21);
    const v31 = `
FuzzerInjectionPoint(22);
        /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(23);
    `;
FuzzerInjectionPoint(24);
    JSON.parse(JSON.stringify({ h: true, type: v31 }));
FuzzerInjectionPoint(25);
    v30[4] = v30;
FuzzerInjectionPoint(26);
    return f26;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
try { f21(); } catch (e) {}
FuzzerInjectionPoint(29);